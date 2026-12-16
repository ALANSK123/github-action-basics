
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
