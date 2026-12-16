
# GitHub Actions - Revision Notes

## Lab 01: First Workflow

### What is GitHub Actions?
A CI/CD automation platform integrated with GitHub.

### Important terminology
- Workflow: Automated process.
- Event: Trigger that starts a workflow.
- Job: A group of steps.
- Runner: Machine executing a job.
- Step: Individual task inside a job.
- Action: Reusable unit of automation.

### Important concepts
- push: Runs when code is pushed.
- workflow_dispatch: Allows manual execution.
- runs-on: Defines the execution environment.
- run: Executes a shell command.

### Execution flow
Push -> Event -> Workflow -> Job -> Runner -> Steps

### What I learned
My first workflow automatically executes shell
commands when I push code to GitHub.



# Lab 02 - Node.js CI Pipeline

## Concepts learned

1. CI = Continuous Integration.
2. push = Trigger workflow on code push.
3. pull_request = Trigger workflow on PR.
4. checkout = Get repository code on runner.
5. setup-node = Configure Node.js.
6. npm ci = Install dependencies from lockfile.
7. npm test = Execute automated tests.

## Important difference

run: Executes shell commands.
uses: Calls reusable GitHub Actions.

## Execution flow

Push / Pull Request
       |
       v
GitHub Actions
       |
       v
Checkout repository
       |
       v
Setup Node.js
       |
       v
Install dependencies
       |
       v
Run automated tests
       |
       v
Pass / Fail

## What I learned

I created a Node.js CI pipeline that automatically
runs tests whenever code is pushed or a pull request
is created against main.

