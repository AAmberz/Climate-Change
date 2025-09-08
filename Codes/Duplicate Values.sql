-- Check for duplicte values
SELECT "Record ID"
FROM "Climate Change"."Combined Data"
GROUP BY "Record ID"
HAVING COUNT (*) > 1;