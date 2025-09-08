-- create a combine table
CREATE TABLE "Climate Change". "Combined Data" as 
SELECT * FROM "Climate Change"."Australia"
UNION
SELECT * FROM "Climate Change". "Brazil"
UNION
SELECT * FROM "Climate Change". "Canada"
UNION
SELECT * FROM "Climate Change". "Germany"
UNION
SELECT * FROM "Climate Change". "India"
UNION
SELECT * FROM "Climate Change". "South Africa"
UNION
SELECT * FROM "Climate Change". "USA"

--Checking Combined Table
SELECT * FROM "Climate Change"."Combined Data";