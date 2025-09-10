SOLUTION 1

Code-challenge

This repository contains three JavaScript solutions, each in its own file:

- `solution1.js` → Function to generate Student Grade
- `solution2.js` → Function to detect speed
- `solution3.js` → Function to calculate net salary

Solution 1: Student Grading Program
This program prompts the user to input student marks (between **0 and 100**) and then outputs the correct grade based on the following criteria:

- **A**: greater than 79
- **B**: between 60 and 79
- **C**: between 49 and 59
- **D**: between 40 and 49
- **E**: less than 40

Example Run
bash
$ node solution1.js
Enter student marks (0 - 100): 85
The grade is: A

Invalid input. Please enter a number between 0 and 100.

SOLUTION 2

This program checks the speed of a car and determines whether the driver is within the speed limit or should receive demerit points.

If the speed is less than 70, the program prints:

Ok

If the speed is above 70, the program awards 1 demerit point for every 5 km/s above the limit and prints the total points.

If the driver gets more than 12 points, the program prints:

License suspended

SOLUTION 3
Description

This program computes an individual’s Net Salary given inputs for Basic Salary and Benefits. It calculates:

Gross Salary (Basic Salary + Benefits)

PAYE (Income Tax) based on Kenya Revenue Authority (KRA) bands

SHIF Deduction (formerly NHIF) under the Social Health Insurance Fund

NSSF Deduction (National Social Security Fund) – employee portion only

Net Salary after statutory deductions

Statutory Rates (Kenya – 2025)
PAYE (Income Tax)

10% on first KSh 24,000

25% on the next KSh 8,333

30% on the next KSh 467,667

32.5% on the next KSh 300,000

35% on income above KSh 800,000 per month

Personal relief: KSh 2,400/month

Kenya Revenue Authority
PwC Tax Summaries
FaidiHR

SHIF (replacing NHIF)

Deduction is 2.75% of gross salary

Minimum monthly deduction: KSh 300

PwC Tax Summaries
Bridge Talent Group
Truehost
Wingubox

NSSF (New Rates effective February 2025)

Tier I: 6% of the first KSh 8,000 → KSh 480 (employee contribution)

Tier II: 6% on income between KSh 8,001 – KSh 72,000 → up to KSh 3,840

Employee’s total NSSF = Tier I + Tier II (capped)
