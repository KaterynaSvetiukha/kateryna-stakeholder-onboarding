# Local Git Workflow

## Working tree

The working tree contains the files in the project folder as they exist on your computer. When you edit, create, or delete a file, Git detects the change here first.

Use `git status` to see the current state of the working tree.

## Staging area

The staging area contains the changes selected for the next commit. Add a file with `git add <file>` or add all intended changes with `git add .`.

Review staged changes with `git diff --staged` before committing.

## Repository

The repository is Git's history of commits and project metadata. A commit records the staged snapshot with an author, message, and parent commit.

Create a commit with `git commit -m "message"`.

## Основні команди

```bash
git status
git add <file>
git diff
git diff --staged
git commit -m "message"
git log --oneline
git switch <branch>
git pull --ff-only
git push
```

## Спостереження після `git add`

Після додавання другого рядка до `example.txt` команда `git diff` не показала змін, оскільки всі зміни файлу вже були перенесені до staging area.

Команда `git diff --staged` показала доданий рядок, оскільки вона порівнює staging area з останнім commit у repository.

Тимчасовий рядок був видимий у `git diff`, доки залишався лише в working tree. Команда `git restore example.txt` прибрала цю unstaged-зміну та повернула файл до версії зі staging area. Уже staged-другий рядок при цьому не зник.

## Безпечне скасування локальних змін

Before discarding anything, inspect the change with `git diff` and confirm that it is not needed.

- Remove an unstaged change in one file:

  ```bash
  git restore <file>
  ```

- Unstage a file while keeping its local changes:

  ```bash
  git restore --staged <file>
  ```

- Remove all unstaged changes in tracked files:

  ```bash
  git restore .
  ```

These commands are destructive for the selected local changes. Do not use `git reset --hard` unless you have explicitly confirmed that all uncommitted changes can be deleted.
