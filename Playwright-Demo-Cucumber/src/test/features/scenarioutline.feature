Feature: Login Scenario Outline test

Scenario Outline: login successfull wiyth multiple users
Given Providing valid url of the app
When Provide valid username as "<username>" and password as "<password>"
Then Click on LoginButton of app
Examples:
|username|password|
|visual_user|secret_sauce|
|standard_user|secret_sauce|
|problem_user|secret_sauce|



