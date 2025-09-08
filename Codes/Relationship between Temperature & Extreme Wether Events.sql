--Relationship between Temperature & Extreme Wether Events
SELECT
	CASE
		WHEN "Temperature" < 10 THEN 'Very Cold(<10°C)'
		WHEN "Temperature" between 10 AND 15 THEN 'Cold(10-15°C)'
		WHEN "Temperature" between 15 AND 20 THEN 'Moderate(15-20°C)'
		WHEN "Temperature" between 20 AND 25 THEN 'Warm(20-25°C)'
		END AS Temperature_Range,
		"Extreme Weather Events",
		COUNT(*) AS Event_Count
FROM "Climate Change"."Combined Data"
WHERE "Extreme Weather Events" <> 'None'
GROUP BY Temperature_Range, "Extreme Weather Events"
ORDER BY Temperature_Range, Event_Count DESC;