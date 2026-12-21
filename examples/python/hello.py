# NEXORA OS Python starter example
apps = ["File Explorer", "Terminal", "Code Editor", "Paint Studio"]

print("Hello from NEXORA OS!")
print("A few apps to explore:")

for number, app in enumerate(apps, start=1):
    print(f"{number}. {app}")
