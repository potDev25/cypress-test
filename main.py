import csv
import sys

file_path = "cypress/support/commands/spcoupon/check-ui.js"
csv_file = "cypress/e2e/spcoupon/TC10/expect/test.csv"

new_code = """Cypress.Commands.add('checUi', () => {
"""

with open(csv_file, newline='', encoding='utf-8') as csvfile:
    reader = csv.DictReader(csvfile)
    for row in reader:
        if row['type'] == 'input':
            new_code += f"  cy.checkInput('{row['selector']}', '{row['label']}')\n"
        if row['type'] == 'button':
            new_code += f"  cy.checkButton('{row['selector']}', '{row['label']}')\n"

new_code += "});"

# Write the code into the blank file
with open(file_path, "w") as f:
    f.write(new_code + "\n")

print("Code written successfully!")
sys.exit(0)   # <- clean exit so Cypress won't hang
