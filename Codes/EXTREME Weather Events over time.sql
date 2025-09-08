--EXTREME Weather Events over time
SELECT TO_CHAR("Date", 'Month') as Month_Name,
	COUNT (*) as Event_Count
FROM "Climate Change"."Combined Data"
WHERE "Extreme Weather Events" <> 'None'
GROUP BY TO_CHAR("Date", 'Month')
ORDER BY MIN("Date");