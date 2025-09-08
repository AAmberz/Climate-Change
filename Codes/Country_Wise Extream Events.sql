--Country_Wise Extream Events
SELECT "Country",
	count (*) as Event_Count
FROM "Climate Change"."Combined Data"
WHERE "Extreme Weather Events" <> 'None'
GROUP BY "Country"
ORDER BY Event_Count desc;