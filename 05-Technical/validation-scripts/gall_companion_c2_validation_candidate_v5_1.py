#!/usr/bin/env python3
# Gall Companion C2 compatibility validation candidate — V5 (conservative build)
import hashlib
import json
import os
import re
import shutil
import time
from html.parser import HTMLParser
from pathlib import Path

TEST_DIR = Path("/tmp/gall-companion-compatibility-test").resolve()
SAMPLE_C_HTML = TEST_DIR / "sample-c-production" / "index.html"
C2_DIR = TEST_DIR / "sample-c2-inline"
C2_HTML = C2_DIR / "index.html"
EXISTING_CHROME_RUNNER = TEST_DIR / "run-chrome-tests.mjs"
RESULTS_DIR = TEST_DIR / "results"
OUT_JSON = RESULTS_DIR / "c2-comparison.json"
OUT_MD = RESULTS_DIR / "c2-validation-report.md"
PROD_DS_DIR = Path("/Users/hazel/Projects/Gall-Companion/design-system").resolve()

CSS_REL_PATHS = [
    "tokens/tokens.css",
    "components/button/button.css",
    "components/basic/basic.css",
    "components/composition/composition.css",
    "components/business/business.css",
]

JS_REL_PATHS = [
    "foundations/icons.js",
    "components/core.js",
    "components/button/button.js",
    "components/basic/basic.js",
    "components/composition/composition.js",
    "components/business/business.js",
]

EXPECTED_11_SEQUENCE = [("style", p) for p in CSS_REL_PATHS] + [("script", p) for p in JS_REL_PATHS]
SVG_NS = "http://www.w3.org/2000/svg"
VOID_ELEMENTS = {
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "link", "meta", "param", "source", "track", "wbr",
}


def sha256_text(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def sha256_file(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def classify_uri(uri: str) -> str:
    u = uri.strip()
    if u == SVG_NS:
        return "svg_namespace"
    if u.startswith("data:"):
        return "data_uri"
    if u.startswith("#"):
        return "anchor"
    if u.startswith("//"):
        return "protocol_relative"
    if u.startswith(("http://", "https://")):
        return "http_https"
    if u.startswith(("mailto:", "tel:", "javascript:")):
        return "other_scheme"
    return "local"


def parse_srcset_urls(srcset_value: str) -> list[str]:
    """Conservatively extract srcset URL tokens without splitting data: URL commas.

    Per the HTML srcset tokenization model, collect a URL through the next ASCII
    whitespace, then strip only trailing commas. Commas inside data URLs remain
    part of the URL. Descriptor syntax is skipped to the next candidate comma.
    Empty or malformed candidates raise ValueError so callers cannot report a
    complete resource scan from an ambiguous attribute.
    """
    urls: list[str] = []
    pos = 0
    length = len(srcset_value)
    ascii_space = "\t\n\f\r "

    while pos < length:
        while pos < length and (srcset_value[pos] in ascii_space or srcset_value[pos] == ","):
            pos += 1
        if pos >= length:
            break

        start = pos
        while pos < length and srcset_value[pos] not in ascii_space:
            pos += 1
        token = srcset_value[start:pos]
        url = token.rstrip(",")
        if not url:
            raise ValueError("Empty srcset URL candidate")
        urls.append(url)

        # A trailing comma on the URL token already ended this candidate.
        if token.endswith(","):
            continue

        # Otherwise skip descriptors until the candidate-separator comma.
        while pos < length and srcset_value[pos] != ",":
            pos += 1
        if pos < length:
            pos += 1

    return urls


def match_confirmed_prod_asset(uri: str, base_dir: Path | None, expected_rel_list: list[str]) -> str | None:
    """Resolve a local URI strictly by exact resolved absolute path equality against PROD_DS_DIR."""
    if base_dir is None or classify_uri(uri) != "local":
        return None
    clean = uri.split("?", 1)[0].split("#", 1)[0].strip()
    if not clean:
        return None
    try:
        resolved = (base_dir / clean).resolve(strict=True)
    except Exception:
        return None
    if not resolved.is_file():
        return None

    matches = []
    for rel in expected_rel_list:
        try:
            prod_abs = (PROD_DS_DIR / rel).resolve(strict=True)
        except Exception:
            continue
        if resolved == prod_abs:
            matches.append(rel)

    if len(matches) == 1:
        return matches[0]
    return None


def load_prod_sources() -> tuple[dict[str, dict], dict[str, dict]]:
    css_map = {}
    for rel in CSS_REL_PATHS:
        p = PROD_DS_DIR / rel
        if not p.is_file():
            raise FileNotFoundError(f"Missing production CSS: {p}")
        raw_bytes = p.read_bytes()
        content = raw_bytes.decode("utf-8")
        css_map[rel] = {
            "rel_path": rel,
            "abs_path": str(p),
            "sha256": hashlib.sha256(raw_bytes).hexdigest(),
            "content": content,
        }

    js_map = {}
    for rel in JS_REL_PATHS:
        p = PROD_DS_DIR / rel
        if not p.is_file():
            raise FileNotFoundError(f"Missing production JS: {p}")
        raw_bytes = p.read_bytes()
        content = raw_bytes.decode("utf-8")
        js_map[rel] = {
            "rel_path": rel,
            "abs_path": str(p),
            "sha256": hashlib.sha256(raw_bytes).hexdigest(),
            "content": content,
        }

    return css_map, js_map


def check_inline_closing_tag_risk(css_map: dict[str, dict], js_map: dict[str, dict]) -> dict:
    """Check all 11 production sources for </style in CSS or </script in JS (case-insensitive)."""
    risks = []
    for rel, info in css_map.items():
        if re.search(r"</style", info["content"], flags=re.I):
            risks.append({"rel_path": rel, "type": "css", "risk": "contains </style"})
    for rel, info in js_map.items():
        if re.search(r"</script", info["content"], flags=re.I):
            risks.append({"rel_path": rel, "type": "js", "risk": "contains </script"})
    return {
        "status": "FAIL" if risks else "PASS",
        "risks": risks,
    }


class ProdTagExtractor(HTMLParser):
    """Extract production inline tags and conservatively validate HTML structure/resources."""

    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.prod_tags = []
        self.all_styles = []
        self.all_inline_scripts = []
        self.html_refs = []
        self.structure_errors = []
        self.unverifiable_reasons = []
        self.resource_scan_errors = []
        self._open_tag_stack = []
        self._in_tag = None
        self._current_attrs = {}
        self._buf = []

    def _collect_refs(self, tag: str, attr_dict: dict[str, str]):
        rel_val = attr_dict.get("rel", "").lower()
        for attr_name in ("src", "href", "poster"):
            if attr_name in attr_dict and attr_dict[attr_name] != "":
                self.html_refs.append({
                    "tag": tag, "attr": attr_name, "value": attr_dict[attr_name],
                    "rel": rel_val, "category": classify_uri(attr_dict[attr_name]),
                })
        if tag == "object" and attr_dict.get("data", "") != "":
            self.html_refs.append({
                "tag": tag, "attr": "data", "value": attr_dict["data"],
                "rel": rel_val, "category": classify_uri(attr_dict["data"]),
            })
        if "srcset" in attr_dict and attr_dict["srcset"] != "":
            try:
                candidates = parse_srcset_urls(attr_dict["srcset"])
                for url_item in candidates:
                    self.html_refs.append({
                        "tag": tag, "attr": "srcset", "value": url_item,
                        "rel": rel_val, "category": classify_uri(url_item),
                    })
            except ValueError as exc:
                self.resource_scan_errors.append(
                    f"Could not reliably parse srcset on <{tag}>: {exc}"
                )

    def handle_starttag(self, tag, attrs):
        t = tag.lower()
        attr_dict = {k.lower(): (v or "") for k, v in attrs}
        self._collect_refs(t, attr_dict)

        if self._in_tag is not None:
            self.structure_errors.append(
                f"Unexpected start tag <{t}> inside unclosed <{self._in_tag}>"
            )
            return

        if t not in VOID_ELEMENTS:
            self._open_tag_stack.append(t)

        if t in ("style", "script"):
            self._in_tag = t
            self._current_attrs = attr_dict
            self._buf = []

    def handle_startendtag(self, tag, attrs):
        t = tag.lower()
        attr_dict = {k.lower(): (v or "") for k, v in attrs}
        self._collect_refs(t, attr_dict)
        if self._in_tag is not None:
            self.structure_errors.append(
                f"Unexpected self-closing tag <{t}/> inside unclosed <{self._in_tag}>"
            )
        if t not in VOID_ELEMENTS:
            self.structure_errors.append(
                f"Non-void HTML element <{t}/> is not self-closing in HTML; "
                "the slash is ignored by HTML parsing"
            )

    def handle_data(self, data):
        if self._in_tag is not None:
            self._buf.append(data)

    def handle_endtag(self, tag):
        t = tag.lower()
        if self._in_tag is not None:
            if t == self._in_tag:
                body = "".join(self._buf)
                prod_src = self._current_attrs.get("data-prod-source")
                if prod_src is not None:
                    self.prod_tags.append({
                        "tag": t, "source": prod_src, "content": body,
                        "sha256": sha256_text(body),
                    })
                if t == "style":
                    self.all_styles.append(body)
                elif t == "script" and "src" not in self._current_attrs:
                    self.all_inline_scripts.append(body)
                self._in_tag = None
                self._current_attrs = {}
                self._buf = []
            else:
                self.structure_errors.append(
                    f"Mismatched closing tag </{t}> inside <{self._in_tag}>"
                )
                return

        if t in VOID_ELEMENTS:
            self.structure_errors.append(f"Void element </{t}> must not have an end tag")
            return
        if not self._open_tag_stack:
            self.structure_errors.append(f"Unexpected closing tag </{t}> with empty stack")
        elif self._open_tag_stack[-1] != t:
            self.structure_errors.append(
                f"Mismatched closing tag </{t}>, expected </{self._open_tag_stack[-1]}>"
            )
        else:
            self._open_tag_stack.pop()


class StructureDOMExtractor(HTMLParser):
    """Conservative static event extractor; never claims browser-DOM equivalence."""

    RCDATA_ELEMENTS = {"title", "textarea"}
    UNSUPPORTED_SPECIAL_ELEMENTS = {
        "xmp", "iframe", "noembed", "noframes", "plaintext", "noscript", "template"
    }

    def __init__(self, mode: str, base_dir: Path | None = None):
        super().__init__(convert_charrefs=True)
        self.mode = mode
        self.base_dir = base_dir
        self.events = []
        self.unverifiable_reasons = []
        self.excluded_prod_assets = []
        self._open_tag_stack = []
        self._skip_stack = []
        self._raw_text_tag = None
        self._raw_text_buf = []
        self._special_text_tag = None
        self._special_text_buf = []

    def _confirmed_prod_link(self, tag: str, attrs_dict: dict[str, str]) -> str | None:
        if tag == "link" and "stylesheet" in attrs_dict.get("rel", "").lower():
            return match_confirmed_prod_asset(attrs_dict.get("href", ""), self.base_dir, CSS_REL_PATHS)
        return None

    def _confirmed_prod_script(self, tag: str, attrs_dict: dict[str, str]) -> str | None:
        if tag == "script" and "src" in attrs_dict:
            return match_confirmed_prod_asset(attrs_dict.get("src", ""), self.base_dir, JS_REL_PATHS)
        return None

    def _confirmed_inlined_prod_tag(self, tag: str, attrs_dict: dict[str, str]) -> str | None:
        src = attrs_dict.get("data-prod-source")
        if tag == "style" and src in CSS_REL_PATHS:
            return src
        if tag == "script" and src in JS_REL_PATHS:
            return src
        return None

    def handle_starttag(self, tag, attrs):
        t = tag.lower()
        attrs_dict = {k.lower(): (v if v is not None else "") for k, v in attrs}

        if self._special_text_tag is not None:
            self.unverifiable_reasons.append(
                f"Nested markup <{t}> encountered inside RCDATA <{self._special_text_tag}>"
            )
            return
        if self._raw_text_tag is not None:
            self.unverifiable_reasons.append(
                f"Unexpected <{t}> inside unclosed <{self._raw_text_tag}>"
            )
            return

        if t in self.UNSUPPORTED_SPECIAL_ELEMENTS:
            self.unverifiable_reasons.append(
                f"Special element <{t}> is not safely modeled by this static parser"
            )

        if self._skip_stack:
            if t not in VOID_ELEMENTS:
                self._skip_stack.append(t)
            return

        if self.mode == "sample_c":
            prod_css = self._confirmed_prod_link(t, attrs_dict)
            if prod_css:
                self.excluded_prod_assets.append(("link", prod_css))
                return
            prod_js = self._confirmed_prod_script(t, attrs_dict)
            if prod_js:
                self.excluded_prod_assets.append(("script", prod_js))
                self._skip_stack.append("script")
                return
        elif self.mode == "sample_c2":
            prod_inline = self._confirmed_inlined_prod_tag(t, attrs_dict)
            if prod_inline:
                self.excluded_prod_assets.append((t, prod_inline))
                self._skip_stack.append(t)
                return

        if t not in VOID_ELEMENTS:
            self._open_tag_stack.append(t)

        sorted_attrs = tuple(sorted(attrs_dict.items()))
        self.events.append(("start", t, sorted_attrs))
        if t in ("script", "style"):
            self._raw_text_tag = t
            self._raw_text_buf = []
        elif t in self.RCDATA_ELEMENTS:
            self._special_text_tag = t
            self._special_text_buf = []

    def handle_startendtag(self, tag, attrs):
        t = tag.lower()
        attrs_dict = {k.lower(): (v if v is not None else "") for k, v in attrs}
        if self._special_text_tag is not None or self._raw_text_tag is not None:
            active = self._special_text_tag or self._raw_text_tag
            self.unverifiable_reasons.append(f"Unexpected <{t}/> inside <{active}>")
            return
        if self._skip_stack:
            if t not in VOID_ELEMENTS:
                self.unverifiable_reasons.append(
                    f"Non-void <{t}/> encountered inside excluded production asset"
                )
            return
        if self.mode == "sample_c" and self._confirmed_prod_link(t, attrs_dict):
            self.excluded_prod_assets.append(("link", self._confirmed_prod_link(t, attrs_dict)))
            return

        sorted_attrs = tuple(sorted(attrs_dict.items()))
        if t in VOID_ELEMENTS:
            self.events.append(("startend", t, sorted_attrs))
        else:
            self.unverifiable_reasons.append(
                f"Non-void HTML element <{t}/> uses XML-style self-closing syntax"
            )
            # HTML ignores the slash for non-void elements; model it as an open tag.
            self._open_tag_stack.append(t)
            self.events.append(("start", t, sorted_attrs))

    def handle_data(self, data):
        if self._skip_stack:
            return
        if self._raw_text_tag is not None:
            self._raw_text_buf.append(data)
            return
        if self._special_text_tag is not None:
            self._special_text_buf.append(data)
            return
        norm = re.sub(r"\s+", " ", data).strip()
        if norm:
            self.events.append(("text", norm))

    def handle_entityref(self, name):
        if self._special_text_tag is not None:
            self._special_text_buf.append(f"&{name};")
        elif self._raw_text_tag is None and not self._skip_stack:
            self.events.append(("entity", name))

    def handle_charref(self, name):
        if self._special_text_tag is not None:
            self._special_text_buf.append(f"&#{name};")
        elif self._raw_text_tag is None and not self._skip_stack:
            self.events.append(("charref", name))

    def handle_endtag(self, tag):
        t = tag.lower()
        if self._skip_stack:
            if t == self._skip_stack[-1]:
                self._skip_stack.pop()
            else:
                self.unverifiable_reasons.append(
                    f"Mismatched end tag </{t}> while skipping {self._skip_stack}"
                )
            return

        if self._raw_text_tag is not None:
            if t != self._raw_text_tag:
                self.unverifiable_reasons.append(
                    f"Mismatched closing tag </{t}> inside <{self._raw_text_tag}>"
                )
                return
            raw_body = "".join(self._raw_text_buf)
            self.events.append(("rawtext", t, sha256_text(raw_body)))
            self._raw_text_tag = None
            self._raw_text_buf = []

        if self._special_text_tag is not None:
            if t != self._special_text_tag:
                self.unverifiable_reasons.append(
                    f"Mismatched closing tag </{t}> inside RCDATA <{self._special_text_tag}>"
                )
                return
            special_body = re.sub(r"\s+", " ", "".join(self._special_text_buf)).strip()
            self.events.append(("specialtext", t, special_body))
            self._special_text_tag = None
            self._special_text_buf = []

        if t in VOID_ELEMENTS:
            self.unverifiable_reasons.append(f"Void element </{t}> must not have an end tag")
            return

        if not self._open_tag_stack:
            self.unverifiable_reasons.append(f"Unexpected closing tag </{t}> with empty stack")
        elif self._open_tag_stack[-1] != t:
            self.unverifiable_reasons.append(
                f"Mismatched closing tag </{t}>, expected </{self._open_tag_stack[-1]}>"
            )
        else:
            self._open_tag_stack.pop()

        self.events.append(("end", t))


def compare_structure_vs_sample_c(c2_html: str, sample_c_path: Path) -> dict:
    if not sample_c_path.is_file():
        return {"status": "NOT VERIFIED", "reason": "Sample C baseline file missing"}

    try:
        c_html = sample_c_path.read_text(encoding="utf-8", errors="replace")
        p_c = StructureDOMExtractor("sample_c", sample_c_path.parent)
        p_c.feed(c_html)
        p_c.close()

        p_c2 = StructureDOMExtractor("sample_c2")
        p_c2.feed(c2_html)
        p_c2.close()
    except Exception as exc:
        return {"status": "NOT VERIFIED", "reason": f"HTMLParser error: {exc}"}

    eof_errors = []
    if p_c._raw_text_tag is not None:
        eof_errors.append(f"Sample C has unclosed <{p_c._raw_text_tag}> at EOF")
    if p_c2._raw_text_tag is not None:
        eof_errors.append(f"Sample C2 has unclosed <{p_c2._raw_text_tag}> at EOF")
    if p_c._special_text_tag is not None:
        eof_errors.append(f"Sample C has unclosed RCDATA <{p_c._special_text_tag}> at EOF")
    if p_c2._special_text_tag is not None:
        eof_errors.append(f"Sample C2 has unclosed RCDATA <{p_c2._special_text_tag}> at EOF")
    if p_c._open_tag_stack:
        eof_errors.append(f"Sample C has unclosed tags at EOF: {p_c._open_tag_stack}")
    if p_c2._open_tag_stack:
        eof_errors.append(f"Sample C2 has unclosed tags at EOF: {p_c2._open_tag_stack}")
    if p_c._skip_stack:
        eof_errors.append(f"Sample C has unclosed skipped stack at EOF: {p_c._skip_stack}")
    if p_c2._skip_stack:
        eof_errors.append(f"Sample C2 has unclosed skipped stack at EOF: {p_c2._skip_stack}")

    # HTMLParser does not implement the HTML5 tree builder's implied-end-tag
    # rules (p/li/dt/dd/option/table cells, etc.). Do not treat its simple stack
    # result as authoritative for documents containing these elements.
    implicit_close_tags = {"p", "li", "dt", "dd", "option", "optgroup", "tr", "td", "th", "thead", "tbody", "tfoot"}
    implicit_close_pattern = r"<\s*/?\s*(?:" + "|".join(sorted(implicit_close_tags)) + r")(?:\s|/|>)"
    if re.search(implicit_close_pattern, c_html, flags=re.I) or re.search(implicit_close_pattern, c2_html, flags=re.I):
        return {
            "status": "NOT VERIFIED",
            "reason": "HTML5 implicit-closing elements are present; Python HTMLParser is not an HTML5 tree builder, so static stack comparison is intentionally not used to PASS/FAIL this structure.",
            "details": ["Potential implicit-closing elements detected: " + ", ".join(sorted(implicit_close_tags))],
        }

    # SVG/MathML foreign-content integration points require browser-grade parsing.
    if re.search(r"<\s*(?:svg|math)(?:\s|>)", c_html + "\n" + c2_html, flags=re.I):
        return {
            "status": "NOT VERIFIED",
            "reason": "SVG/MathML foreign-content namespace and integration-point behavior is not fully modeled.",
            "details": ["Includes svg/math; foreignObject, desc, title, and MathML integration points are not browser-verified."],
        }

    if p_c.unverifiable_reasons or p_c2.unverifiable_reasons or eof_errors:
        return {
            "status": "NOT VERIFIED",
            "reason": "HTMLParser encountered unclosed tags, invalid nesting, or unverifiable constructs",
            "details": p_c.unverifiable_reasons + p_c2.unverifiable_reasons + eof_errors,
        }

    if not p_c.events or not p_c2.events:
        return {"status": "NOT VERIFIED", "reason": "Parsed HTMLParser event stream is empty"}

    if len(p_c.excluded_prod_assets) != 11 or len(p_c2.excluded_prod_assets) != 11:
        return {
            "status": "NOT VERIFIED",
            "reason": (
                f"Expected 11 confirmed production assets excluded in both files; "
                f"got Sample C={len(p_c.excluded_prod_assets)}, C2={len(p_c2.excluded_prod_assets)}"
            ),
        }

    if p_c.events == p_c2.events:
        return {
            "status": "PASS",
            "comparison_method": "静态 HTMLParser 事件流比较",
            "is_real_browser_dom_comparison": False,
            "event_count": len(p_c.events),
            "note": "静态 HTMLParser 事件流一致（非浏览器真实 DOM 比较，不能证明运行时 DOM 等价）。",
        }

    first_diff = None
    for idx in range(min(len(p_c.events), len(p_c2.events))):
        if p_c.events[idx] != p_c2.events[idx]:
            first_diff = {
                "index": idx,
                "sample_c": repr(p_c.events[idx])[:200],
                "sample_c2": repr(p_c2.events[idx])[:200],
            }
            break

    return {
        "status": "FAIL",
        "comparison_method": "静态 HTMLParser 事件流比较",
        "is_real_browser_dom_comparison": False,
        "sample_c_events": len(p_c.events),
        "sample_c2_events": len(p_c2.events),
        "first_diff": first_diff,
        "reason": "静态 HTMLParser 事件流或原有内联内容与 Sample C 不一致",
    }


def verify_c2_html(target_html: Path, css_map: dict[str, dict], js_map: dict[str, dict], sample_c_html: Path) -> dict:
    if not target_html.is_file():
        return {
            "exists": False,
            "structural_valid": False,
            "safe_to_replace": False,
            "status": "FAIL",
            "reason": "file missing",
        }

    html = target_html.read_text(encoding="utf-8", errors="replace")
    parser = ProdTagExtractor()
    try:
        parser.feed(html)
        parser.close()
    except Exception as exc:
        return {
            "exists": True,
            "file": str(target_html),
            "structural_valid": False,
            "safe_to_replace": False,
            "status": "NOT VERIFIED",
            "reason": f"ProdTagExtractor HTMLParser error: {exc}",
        }

    parser_definite_errors = list(parser.structure_errors)
    parser_uncertainties = list(parser.unverifiable_reasons)
    # Do not label simple stack mismatches as definite HTML errors when the
    # document contains elements whose end tags may be implied by HTML5 rules.
    implicit_close_tags = {"p", "li", "dt", "dd", "option", "optgroup", "tr", "td", "th", "thead", "tbody", "tfoot"}
    implicit_close_pattern = r"<\s*/?\s*(?:" + "|".join(sorted(implicit_close_tags)) + r")(?:\s|/|>)"
    if re.search(implicit_close_pattern, html, flags=re.I):
        parser_uncertainties.append(
            "HTML5 implicit-closing elements are present; Python HTMLParser stack mismatches are not treated as definite structural errors."
        )
        parser_uncertainties.extend(parser_definite_errors)
        parser_definite_errors = []
    if re.search(r"<\s*(?:svg|math)(?:\s|>)", html, flags=re.I):
        parser_uncertainties.append(
            "SVG/MathML foreign-content namespace and integration-point behavior is not fully modeled (foreignObject/desc/title/MathML integration points)."
        )
    parser_eof_errors = []
    if parser._in_tag is not None:
        parser_eof_errors.append(f"Unclosed <{parser._in_tag}> at EOF")
    if parser._open_tag_stack:
        parser_eof_errors.append(f"Unclosed tags at EOF: {parser._open_tag_stack}")
    parser_uncertainties.extend(parser_eof_errors)

    # 1. Per-tag verification of all 11 production source tags
    found_sequence = [(item["tag"], item["source"]) for item in parser.prod_tags]
    overall_order_ok = (found_sequence == EXPECTED_11_SEQUENCE)

    css_found = [item for item in parser.prod_tags if item["tag"] == "style"]
    js_found = [item for item in parser.prod_tags if item["tag"] == "script"]
    css_order_ok = ([item["source"] for item in css_found] == CSS_REL_PATHS)
    js_order_ok = ([item["source"] for item in js_found] == JS_REL_PATHS)

    expected_names = set(CSS_REL_PATHS) | set(JS_REL_PATHS)
    unknown_sources = [
        {"tag": item["tag"], "source": item["source"]}
        for item in parser.prod_tags
        if item["source"] not in expected_names
    ]
    wrong_tag_types = [
        {"tag": item["tag"], "source": item["source"]}
        for item in parser.prod_tags
        if (item["source"] in css_map and item["tag"] != "style")
        or (item["source"] in js_map and item["tag"] != "script")
    ]

    per_source_checks = []
    all_sha_and_count_ok = True

    for expected_tag, rel, src_map in (
        [("style", r, css_map) for r in CSS_REL_PATHS]
        + [("script", r, js_map) for r in JS_REL_PATHS]
    ):
        matches = [
            item for item in parser.prod_tags
            if item["tag"] == expected_tag and item["source"] == rel
        ]
        expected_sha = src_map[rel]["sha256"]
        if len(matches) != 1:
            all_sha_and_count_ok = False
            per_source_checks.append({
                "tag": expected_tag,
                "rel_path": rel,
                "count": len(matches),
                "expected_sha256": expected_sha,
                "actual_sha256": None,
                "ok": False,
            })
        else:
            actual_sha = matches[0]["sha256"]
            ok = (actual_sha == expected_sha)
            if not ok:
                all_sha_and_count_ok = False
            per_source_checks.append({
                "tag": expected_tag,
                "rel_path": rel,
                "count": 1,
                "expected_sha256": expected_sha,
                "actual_sha256": actual_sha,
                "ok": ok,
            })

    tag_deterministic_checks_pass = (
        overall_order_ok
        and css_order_ok
        and js_order_ok
        and all_sha_and_count_ok
        and len(unknown_sources) == 0
        and len(wrong_tag_types) == 0
        and len(parser_definite_errors) == 0
    )
    if parser_uncertainties:
        tag_check_status = "NOT VERIFIED"
    elif not tag_deterministic_checks_pass:
        tag_check_status = "FAIL"
    else:
        tag_check_status = "PASS"
    tags_valid = (tag_check_status == "PASS")

    # 2. Static HTMLParser event stream comparison
    structure_check = compare_structure_vs_sample_c(html, sample_c_html)

    # 3. Resource checks (HTML src/href/srcset/poster/object data, CSS @import/url(), JS dynamic loaders)
    html_local_refs = [r for r in parser.html_refs if r["category"] == "local"]
    html_external_refs = [r for r in parser.html_refs if r["category"] in ("http_https", "protocol_relative")]
    html_data_refs = [r for r in parser.html_refs if r["category"] == "data_uri"]
    html_anchor_refs = [r for r in parser.html_refs if r["category"] == "anchor"]

    all_css_text = "\n".join(parser.all_styles)
    css_imports_classified = [
        {"value": u, "category": classify_uri(u)}
        for u in re.findall(r'@import\s+(?:url\()?\s*["\']?([^"\');\s]+)["\']?\)?', all_css_text, flags=re.I)
    ]
    css_urls_classified = [
        {"value": u, "category": classify_uri(u)}
        for u in re.findall(r'url\(\s*["\']?([^"\')]+)["\']?\s*\)', all_css_text, flags=re.I)
    ]
    css_local_refs = [
        item for item in (css_imports_classified + css_urls_classified)
        if item["category"] == "local"
    ]
    css_external_refs = [
        item for item in (css_imports_classified + css_urls_classified)
        if item["category"] in ("http_https", "protocol_relative")
    ]

    all_js_text = "\n".join(parser.all_inline_scripts).replace(SVG_NS, "")
    js_dynamic_patterns = [
        ("fetch", r"\bfetch\s*\("),
        ("XMLHttpRequest", r"\bXMLHttpRequest\b"),
        ("dynamic_import", r"\bimport\s*\("),
        ("createElement_script_or_link", r"""document\.createElement\s*\(\s*["'](?:script|link)["']\s*\)"""),
        ("dynamic_src_or_href_assignment", r"""\.\s*(?:src|href)\s*="""),
        ("Worker_or_SharedWorker", r"\b(?:Shared)?Worker\s*\("),
        ("sendBeacon", r"\bnavigator\.sendBeacon\s*\("),
    ]
    js_dynamic_hits = []
    for label, pat in js_dynamic_patterns:
        hits = re.findall(pat, all_js_text)
        if hits:
            js_dynamic_hits.append({"pattern": label, "count": len(hits)})

    has_local_resource = bool(html_local_refs or css_local_refs)
    if has_local_resource:
        resource_status = "FAIL"
    elif parser.resource_scan_errors:
        resource_status = "NOT VERIFIED"
    else:
        # Static scanning has known uncovered surfaces; absence of detected local
        # references is not proof that all resource loading has been covered.
        resource_status = "NOT FULLY VERIFIED"

    structural_valid = (
        tags_valid
        and structure_check["status"] == "PASS"
        and not has_local_resource
    )
    safe_to_replace = False  # This script has no automatic replacement capability.

    component_statuses = [
        tag_check_status,
        structure_check["status"],
        resource_status,
    ]
    if "FAIL" in component_statuses:
        overall_verify_status = "FAIL"
    elif "NOT VERIFIED" in component_statuses:
        overall_verify_status = "NOT VERIFIED"
    elif "NOT FULLY VERIFIED" in component_statuses:
        overall_verify_status = "NOT FULLY VERIFIED"
    else:
        overall_verify_status = "PASS"

    return {
        "exists": True,
        "file": str(target_html),
        "file_sha256": sha256_file(target_html),
        "bytes": len(html.encode("utf-8")),
        "parser_structure_errors": parser_definite_errors,
        "parser_unverifiable_reasons": parser_uncertainties,
        "parser_eof_errors": parser_eof_errors,
        "tag_check_status": tag_check_status,
        "overall_11_order_ok": overall_order_ok,
        "css_order_ok": css_order_ok,
        "js_order_ok": js_order_ok,
        "unknown_sources": unknown_sources,
        "wrong_tag_types": wrong_tag_types,
        "per_source_checks": per_source_checks,
        "tags_valid": tags_valid,
        "structure_check": structure_check,
        "resource_check": {
            "status": resource_status,
            "scan_errors": parser.resource_scan_errors,
            "covered_html_attributes": ["src", "href", "srcset", "poster", "object[data]"],
            "srcset_parser": "HTML URL-token parsing; internal data: commas retained; trailing commas delimit candidates",
            "uncovered_resource_limitations": [
                "HTMLParser is not a browser HTML5 tree builder; static event equality is not real DOM equivalence",
                "title/textarea RCDATA is compared conservatively; unsupported special text elements return NOT VERIFIED",
                "Inline style attributes (style='background: url(...)')",
                "Meta refresh URLs (<meta http-equiv='refresh'>)",
                "SVG <use href/xlink:href> external fragment references",
                "Dynamic JS resource loading (concatenated URLs, runtime DOM injection, Worker/import/fetch)",
            ],
            "html_local_refs": html_local_refs,
            "html_external_refs": html_external_refs,
            "html_data_uri_count": len(html_data_refs),
            "html_anchor_count": len(html_anchor_refs),
            "css_local_refs": css_local_refs,
            "css_external_refs": css_external_refs,
            "js_dynamic_loader_hits": js_dynamic_hits,
        },
        "structural_valid": structural_valid,
        "safe_to_replace": safe_to_replace,
        "status": overall_verify_status,
    }


class ProdRefSpanFinder(HTMLParser):
    """Locate exact character spans of confirmed production <link> and <script> tags using HTMLParser."""

    def __init__(self, html_text: str, base_dir: Path):
        super().__init__(convert_charrefs=False)
        self.html_text = html_text
        self.base_dir = base_dir
        self.line_offsets = [0]
        for idx, ch in enumerate(html_text):
            if ch == "\n":
                self.line_offsets.append(idx + 1)

        self.spans_to_remove = []
        self.removed_css = []
        self.removed_js = []
        self.preserved_non_prod_local = []
        self.errors = []
        self._active_prod_script = None

    def _pos_to_index(self, pos: tuple[int, int]) -> int:
        lineno, col = pos
        return self.line_offsets[lineno - 1] + col

    def _check_link(self, attrs_dict: dict[str, str], start_idx: int, raw_tag: str | None):
        if raw_tag is None or self.html_text[start_idx:start_idx + len(raw_tag)] != raw_tag:
            self.errors.append("Failed to align <link> raw tag span")
            return
        if "stylesheet" in attrs_dict.get("rel", "").lower() and "href" in attrs_dict:
            href = attrs_dict["href"]
            prod_rel = match_confirmed_prod_asset(href, self.base_dir, CSS_REL_PATHS)
            if prod_rel:
                self.removed_css.append(prod_rel)
                self.spans_to_remove.append((start_idx, start_idx + len(raw_tag)))
            elif classify_uri(href) == "local":
                self.preserved_non_prod_local.append({"tag": "link", "ref": href})

    def handle_starttag(self, tag, attrs):
        t = tag.lower()
        attrs_dict = {k.lower(): (v or "") for k, v in attrs}
        start_idx = self._pos_to_index(self.getpos())
        raw_tag = self.get_starttag_text()

        if t == "link":
            self._check_link(attrs_dict, start_idx, raw_tag)
        elif t == "script" and "src" in attrs_dict:
            src = attrs_dict["src"]
            prod_rel = match_confirmed_prod_asset(src, self.base_dir, JS_REL_PATHS)
            if prod_rel:
                if raw_tag is None or self.html_text[start_idx:start_idx + len(raw_tag)] != raw_tag:
                    self.errors.append("Failed to align <script> start tag span")
                    return
                self._active_prod_script = (prod_rel, start_idx)
            elif classify_uri(src) == "local":
                self.preserved_non_prod_local.append({"tag": "script", "ref": src})

    def handle_startendtag(self, tag, attrs):
        t = tag.lower()
        attrs_dict = {k.lower(): (v or "") for k, v in attrs}
        start_idx = self._pos_to_index(self.getpos())
        raw_tag = self.get_starttag_text()
        if t == "link":
            self._check_link(attrs_dict, start_idx, raw_tag)

    def handle_endtag(self, tag):
        if tag.lower() == "script" and self._active_prod_script is not None:
            prod_rel, start_idx = self._active_prod_script
            end_tag_start = self._pos_to_index(self.getpos())
            end_gt = self.html_text.find(">", end_tag_start)
            if end_gt == -1:
                self.errors.append("Failed to locate closing '>' for </script>")
            else:
                self.removed_js.append(prod_rel)
                self.spans_to_remove.append((start_idx, end_gt + 1))
            self._active_prod_script = None


class HtmlEndTagLocator(HTMLParser):
    """Locate real HTML end-tag tokens; HTMLParser ignores comments and raw-text bodies."""

    def __init__(self, html_text: str):
        super().__init__(convert_charrefs=False)
        self.html_text = html_text
        self.line_offsets = [0]
        for idx, ch in enumerate(html_text):
            if ch == "\n":
                self.line_offsets.append(idx + 1)
        self.end_tags = {"head": [], "body": []}
        self.errors = []

    def _index(self):
        line, col = self.getpos()
        return self.line_offsets[line - 1] + col

    def handle_endtag(self, tag):
        t = tag.lower()
        if t not in self.end_tags:
            return
        start = self._index()
        # HTMLParser invokes this callback only for a parsed end-tag token, not
        # for text inside comments or script/style raw-text content.
        close = self.html_text.find(">", start)
        if close < 0:
            self.errors.append(f"Could not locate '>' for </{t}> at character {start}")
            return
        raw = self.html_text[start:close + 1]
        if not re.fullmatch(r"</\s*" + re.escape(t) + r"\s*>", raw, flags=re.I):
            self.errors.append(f"Ambiguous end-tag token for </{t}>: {raw!r}")
            return
        self.end_tags[t].append((start, close + 1))


def _write_new_file_exclusive(path: Path, content: bytes) -> None:
    """Create a new file only; never truncate or replace an existing path."""
    flags = os.O_WRONLY | os.O_CREAT | os.O_EXCL
    fd = os.open(str(path), flags, 0o600)
    try:
        with os.fdopen(fd, "wb") as stream:
            stream.write(content)
            stream.flush()
            os.fsync(stream.fileno())
    except Exception:
        # Do not delete a partially-created evidence file automatically.
        raise


def build_candidate_c2(candidate_path: Path, css_map: dict[str, dict], js_map: dict[str, dict]) -> dict:
    if not SAMPLE_C_HTML.is_file():
        return {"status": "NOT VERIFIED", "reason": "Sample C baseline missing"}

    html = SAMPLE_C_HTML.read_text(encoding="utf-8")

    # HTMLParser is not an HTML5 foreign-content tree builder. Refuse to claim
    # safe insertion when SVG/MathML namespace transitions may affect parsing.
    if re.search(r"<\s*(?:svg|math)(?:\s|>)", html, flags=re.I):
        return {
            "status": "NOT VERIFIED",
            "reason": "Sample C contains SVG/MathML foreign content; namespace and integration-point parsing is not fully modeled (including foreignObject/desc/title).",
        }

    finder = ProdRefSpanFinder(html, SAMPLE_C_HTML.parent)
    locator = HtmlEndTagLocator(html)
    try:
        finder.feed(html)
        finder.close()
        locator.feed(html)
        locator.close()
    except Exception as exc:
        return {"status": "NOT VERIFIED", "reason": f"HTML tokenization failed: {exc}"}

    if finder.errors or finder._active_prod_script is not None:
        return {
            "status": "NOT VERIFIED",
            "reason": "Unable to reliably locate production asset spans in Sample C",
            "errors": finder.errors,
        }

    if locator.errors or len(locator.end_tags["head"]) != 1 or len(locator.end_tags["body"]) != 1:
        return {
            "status": "NOT VERIFIED",
            "reason": "Expected exactly one unambiguous real </head> and </body> token; insertion was stopped.",
            "locator_errors": locator.errors,
            "head_end_tag_count": len(locator.end_tags["head"]),
            "body_end_tag_count": len(locator.end_tags["body"]),
        }

    head_start, head_end = locator.end_tags["head"][0]
    body_start, body_end = locator.end_tags["body"][0]
    if head_end > body_start:
        return {"status": "NOT VERIFIED", "reason": "The unique </head> does not precede the unique </body>."}

    if sorted(finder.removed_css) != sorted(CSS_REL_PATHS) or sorted(finder.removed_js) != sorted(JS_REL_PATHS):
        return {
            "status": "NOT VERIFIED",
            "reason": "Could not uniquely confirm all 11 production CSS/JS references by exact path equality",
            "removed_css": finder.removed_css,
            "removed_js": finder.removed_js,
            "preserved_non_prod_local": finder.preserved_non_prod_local,
        }

    parts = []
    cursor = 0
    for start_idx, end_idx in sorted(finder.spans_to_remove):
        if start_idx < cursor or end_idx > len(html):
            return {"status": "NOT VERIFIED", "reason": "Overlapping or out-of-range production tag spans detected"}
        parts.append(html[cursor:start_idx])
        cursor = end_idx
    parts.append(html[cursor:])
    html_updated = "".join(parts)

    # Re-locate the real end tags after removal. This avoids stale offsets and
    # never uses string replace() against arbitrary source text.
    final_locator = HtmlEndTagLocator(html_updated)
    try:
        final_locator.feed(html_updated)
        final_locator.close()
    except Exception as exc:
        return {"status": "NOT VERIFIED", "reason": f"Post-removal tokenization failed: {exc}"}
    if final_locator.errors or len(final_locator.end_tags["head"]) != 1 or len(final_locator.end_tags["body"]) != 1:
        return {"status": "NOT VERIFIED", "reason": "Could not re-confirm unique real head/body end tags after removing external production tags", "errors": final_locator.errors}

    css_payload = "".join(
        f'<style data-prod-source="{rel}">{css_map[rel]["content"]}</style>\n'
        for rel in CSS_REL_PATHS
    )
    js_payload = "".join(
        f'<script data-prod-source="{rel}">{js_map[rel]["content"]}</script>\n'
        for rel in JS_REL_PATHS
    )

    head_pos = final_locator.end_tags["head"][0][0]
    body_pos = final_locator.end_tags["body"][0][0]
    if head_pos >= body_pos:
        return {"status": "NOT VERIFIED", "reason": "Post-removal head/body insertion positions are ambiguous"}
    html_updated = html_updated[:body_pos] + js_payload + html_updated[body_pos:]
    # Inserting scripts after head position does not affect earlier head offset.
    html_updated = html_updated[:head_pos] + css_payload + html_updated[head_pos:]

    try:
        _write_new_file_exclusive(candidate_path, html_updated.encode("utf-8"))
    except FileExistsError:
        return {"status": "NOT VERIFIED", "reason": f"Candidate path already exists; refusing to overwrite: {candidate_path}"}
    except Exception as exc:
        return {"status": "NOT VERIFIED", "reason": f"Exclusive candidate creation failed: {exc}"}

    return {
        "status": "BUILT",
        "candidate_file": str(candidate_path),
        "removed_css": finder.removed_css,
        "removed_js": finder.removed_js,
        "preserved_non_prod_local": finder.preserved_non_prod_local,
        "insertion_method": "HTMLParser token-position insertion at unique real </head> and </body> tokens; no string replace",
        "candidate_creation": "exclusive create; existing files are never overwritten",
    }


def inspect_and_evaluate_chrome_runner() -> dict:
    """Read-only check; never modifies or executes runner without auditable C2 runtime evidence."""
    return {
        "runner_exists": EXISTING_CHROME_RUNNER.is_file(),
        "path": str(EXISTING_CHROME_RUNNER),
        "execution": {
            "status": "NOT EXECUTED",
            "reason": "Existing runner lacks auditable structured C2 navigation, viewport, and interaction assertion evidence.",
        },
        "viewports": {
            "1440x900": "NOT EXECUTED",
            "390x844": "NOT EXECUTED",
            "320x568": "NOT EXECUTED",
        },
        "bottom_sheet": "NOT EXECUTED",
    }


def main():
    RESULTS_DIR.mkdir(parents=True, exist_ok=True)
    css_map, js_map = load_prod_sources()
    inline_risk_check = check_inline_closing_tag_risk(css_map, js_map)

    existing_c2_check = verify_c2_html(C2_HTML, css_map, js_map, SAMPLE_C_HTML)
    candidate_c2_check = {"status": "NOT EXECUTED", "reason": "No candidate generated"}
    final_c2_check = existing_c2_check
    c2_action = "CANDIDATE_ONLY_MODE"
    safety_audit = None
    candidate_path = None

    if inline_risk_check["status"] == "FAIL":
        c2_action = "BUILD_STOPPED_INLINE_CLOSING_TAG_RISK"
        candidate_c2_check = {
            "status": "FAIL",
            "reason": "Inline closing tag risk detected in production sources",
        }
    else:
        ts = time.strftime("%Y%m%d-%H%M%S", time.gmtime()) + f"-{time.time_ns() % 1_000_000_000:09d}"
        C2_DIR.mkdir(parents=True, exist_ok=True)

        # Preserve evidence only. The official C2 is never written, replaced, or deleted.
        original_exists_before = C2_HTML.is_file()
        original_sha_before = sha256_file(C2_HTML) if original_exists_before else None
        original_backup_path = None
        backup_status = "NO_ORIGINAL_C2"

        if original_exists_before:
            original_backup_path = C2_DIR / f".c2-original-preserved-{ts}.html"
            try:
                # Exclusive destination creation prevents clobbering prior evidence.
                with C2_HTML.open("rb") as src, original_backup_path.open("xb") as dst:
                    shutil.copyfileobj(src, dst)
                    dst.flush()
                    os.fsync(dst.fileno())
                if sha256_file(original_backup_path) == original_sha_before:
                    backup_status = "BACKUP_SHA256_VERIFIED"
                else:
                    backup_status = "BACKUP_SHA256_MISMATCH"
                    original_backup_path = None
            except Exception as exc:
                backup_status = f"BACKUP_FAILED: {exc}"
                original_backup_path = None

        if backup_status in ("BACKUP_SHA256_MISMATCH",) or backup_status.startswith("BACKUP_FAILED"):
            c2_action = "BUILD_STOPPED_BACKUP_EVIDENCE_FAILURE"
            candidate_c2_check = {
                "status": "NOT VERIFIED",
                "reason": backup_status,
            }
        else:
            candidate_path = C2_DIR / f".c2-candidate-{ts}.html"
            build_res = build_candidate_c2(candidate_path, css_map, js_map)

            if build_res.get("status") != "BUILT":
                c2_action = "BUILD_STOPPED_NOT_VERIFIED"
                candidate_c2_check = {
                    "status": "NOT VERIFIED",
                    "build_result": build_res,
                }
            else:
                candidate_c2_check = verify_c2_html(
                    candidate_path, css_map, js_map, SAMPLE_C_HTML
                )
                c2_action = "CANDIDATE_BUILT_AND_VERIFIED_WITHOUT_OFFICIAL_REPLACEMENT"

            # Detect whether the official target changed independently while this
            # candidate was being prepared. Never attempt to restore or overwrite it.
            original_exists_after = C2_HTML.is_file()
            original_sha_after = (
                sha256_file(C2_HTML) if original_exists_after else None
            )
            official_unchanged = (
                original_exists_before == original_exists_after
                and original_sha_before == original_sha_after
            )
            if not official_unchanged:
                c2_action = "OFFICIAL_C2_CHANGED_EXTERNALLY_DURING_CANDIDATE_BUILD"
            safety_audit = {
                "official_c2_existed_before": original_exists_before,
                "official_c2_sha256_before": original_sha_before,
                "original_backup_preserved": (
                    str(original_backup_path) if original_backup_path else None
                ),
                "backup_status": backup_status,
                "candidate_file": str(candidate_path) if candidate_path else None,
                "official_c2_existed_after": original_exists_after,
                "official_c2_sha256_after": original_sha_after,
                "official_c2_unchanged_during_build": official_unchanged,
                "official_c2_write_operations_performed": False,
                "automatic_restore_operations_performed": False,
            }

    chrome_eval = inspect_and_evaluate_chrome_runner()
    active_c2_eval = (
        candidate_c2_check
        if candidate_c2_check.get("exists")
        else candidate_c2_check
    )

    required_statuses = [
        inline_risk_check["status"],
        active_c2_eval.get("tag_check_status", active_c2_eval.get("status", "NOT VERIFIED")),
        active_c2_eval.get("structure_check", {}).get("status", "NOT VERIFIED"),
        active_c2_eval.get("resource_check", {}).get("status", "NOT FULLY VERIFIED"),
        chrome_eval["execution"]["status"],
        chrome_eval["viewports"]["1440x900"],
        chrome_eval["viewports"]["390x844"],
        chrome_eval["viewports"]["320x568"],
        chrome_eval["bottom_sheet"],
    ]

    if "FAIL" in required_statuses:
        overall_status = "FAIL"
    elif "NOT VERIFIED" in required_statuses:
        overall_status = "NOT VERIFIED"
    elif "NOT EXECUTED" in required_statuses:
        overall_status = "NOT EXECUTED"
    elif "NOT FULLY VERIFIED" in required_statuses:
        overall_status = "NOT FULLY VERIFIED"
    else:
        overall_status = "PASS"

    comparison = {
        "generated_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "overall_c2_status": overall_status,
        "candidate_only_mode": True,
        "official_c2_write_enabled": False,
        "chrome_runner_execution_enabled": False,
        "automatic_replacement_supported": False,
        "baseline_sample_c": str(SAMPLE_C_HTML),
        "production_design_system": str(PROD_DS_DIR),
        "inline_closing_tag_risk": inline_risk_check,
        "c2_action": c2_action,
        "safety_audit": safety_audit,
        "existing_c2_check": existing_c2_check,
        "candidate_c2_check": candidate_c2_check,
        "final_c2_check": final_c2_check,
        "chrome_runner": chrome_eval,
        "safari_test_status": "NOT EXECUTED",
        "figma_test_status": "NOT EXECUTED",
    }
    out_json = RESULTS_DIR / f"c2-comparison-{time.time_ns()}.json"
    out_md = RESULTS_DIR / f"c2-validation-report-{time.time_ns()}.md"
    _write_new_file_exclusive(out_json, json.dumps(comparison, indent=2, ensure_ascii=False).encode("utf-8"))

    md = f"""# Gall Companion C2 兼容性验证报告

- **生成时间 (UTC)**: {comparison['generated_at']}
- **C2 整体状态**: `{overall_status}`
- **运行模式**: 仅生成并验证独立候选文件；不包含自动替换或自动恢复正式 C2 的代码
- **Sample C 基准**: `{SAMPLE_C_HTML}`
- **生产源码目录**: `{PROD_DS_DIR}`
- **内联结束标签风险检查 (`</style>` / `</script>`)**: `{inline_risk_check['status']}`
- **C2 处理动作**: `{c2_action}`

## 1. 原文件与候选文件状态

| 检查对象 | 总体状态 | 标签与 SHA-256 | 静态 HTMLParser 事件流比较 | 资源检查 |
| --- | --- | --- | --- | --- |
| 原正式 C2 | `{existing_c2_check.get('status')}` | `{existing_c2_check.get('tag_check_status', existing_c2_check.get('tags_valid'))}` | `{existing_c2_check.get('structure_check', {}).get('status')}` | `{existing_c2_check.get('resource_check', {}).get('status')}` |
| 候选 C2 | `{candidate_c2_check.get('status')}` | `{candidate_c2_check.get('tag_check_status', 'N/A')}` | `{candidate_c2_check.get('structure_check', {}).get('status', 'N/A')}` | `{candidate_c2_check.get('resource_check', {}).get('status', 'N/A')}` |

> 静态 HTMLParser 事件流比较不是浏览器真实 DOM 比较。资源检查存在明确的静态分析覆盖边界，因此不能仅凭未发现本地资源就报告 PASS。

## 2. Chrome / Safari / Figma 验证状态

- **Chrome C2 执行**: `{chrome_eval['execution']['status']}`
- **Chrome 1440×900**: `{chrome_eval['viewports']['1440x900']}`
- **Chrome 390×844**: `{chrome_eval['viewports']['390x844']}`
- **Chrome 320×568**: `{chrome_eval['viewports']['320x568']}`
- **Chrome Bottom Sheet**: `{chrome_eval['bottom_sheet']}`
- **Safari**: `NOT EXECUTED`
- **Figma HTML Layer Builder**: `NOT EXECUTED`

## 3. 自动替换限制

- 自动替换能力：`False`
- 正式 C2 写入操作：`False`
- 自动恢复操作：`False`
- 仅保留原文件快照、候选文件和 SHA-256 证据。
"""
    _write_new_file_exclusive(out_md, md.encode("utf-8"))
    print(md)
    print(f"\nJSON report: {out_json}\nMarkdown report: {out_md}")


if __name__ == "__main__":
    main()
