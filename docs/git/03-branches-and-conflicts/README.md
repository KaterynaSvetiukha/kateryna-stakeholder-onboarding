# Розв'язання конфлікту злиття (Merge Conflict)

## 1. Використані команди
Ось основні кроки та команди, які призвели до конфлікту та його вирішення:

*   Створення основної гілки тікета: `git switch -c learn/STU-187-branches-conflicts`
*   Фіксація базової версії (draft): `git add .` та `docs(git): add conflict base example`
*   Створення допоміжної гілки: `git switch -c learn/STU-187-branches-conflicts-alternative`
*   Фіксація змін у допоміжній гілці (teammate review): `git add .` та `docs(git): add conflict base example`
*   Повернення в основну гілку: `git switch learn/STU-187-branches-conflicts`
*   Фіксація змін в основній гілці (mentor review): `git add .` та `git commit -m "docs(git): add conflict base example 2`
*   Спроба злиття, що викликала конфлікт: `git merge learn/STU-187-branches-conflicts-alternative`
*   Завершення злиття (після редагування): `git add .` та `git commit`

## 2. Причина конфлікту
Конфлікт (Merge Conflict) виник через те, що в обох гілках ми змінили один і той самий рядок у файлі `conflict-demo.md` (замінили `Status: draft` на різні значення). Git не зміг автоматично визначити, яку з двох змін слід залишити, тому зупинив злиття і попросив втручання людини.

## 3. Пояснення маркерів (Conflict Markers)
Коли виникає конфлікт, Git додає у файл спеціальні маркери, щоб показати, де саме розійшлися версії:
*   `<<<<<<< HEAD` — вказує на початок змін із нашої поточної гілки (`learn/STU-187-branches-conflicts`), в яку ми робимо merge.
*   `=======` — роздільник, який відділяє зміни нашої гілки від змін гілки, яку ми намагаємося влити.
*   `>>>>>>> learn/STU-187-branches-conflicts-alternative` — вказує на зміни з гілки, яку ми вливаємо, та позначає кінець конфліктного блоку.

## 4. Опис прийнятого рішення
Конфліктні маркери були видалені вручну. Замість того, щоб обирати лише одну версію, було прийнято рішення об'єднати зміни, щоб зберегти обидва факти. Фінальний рядок тепер має вигляд:
`Status: reviewed by teammate and readiness for mentor review`