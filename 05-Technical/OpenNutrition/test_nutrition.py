import sqlite3

# 1. 连接到刚才生成的营养数据库
db_path = r"C:\OpenNutrition\mcp-opennutrition-master\mcp-opennutrition-main\data_local\opennutrition_foods.db"
conn = sqlite3.connect(db_path)
cur = conn.cursor()

# 2. 随便查几个食物名字，例如 chicken breast / egg / apple
keyword = "chicken breast"  # 你可以改成 "egg" / "apple" 等

# 这条语句可能和实际表结构略有出入，但我们先试：看看有哪些列
cur.execute("PRAGMA table_info(foods);")
print("表结构：")
for col in cur.fetchall():
    print(col)

print("\n随便查几条包含关键字的食物：")
cur.execute("SELECT * FROM foods WHERE description LIKE ? LIMIT 5;", (f"%{keyword}%",))
rows = cur.fetchall()
for row in rows:
    print(row)

conn.close()
