--WHICH BIOME TYPES ARE MORE RISK FROM EXTREME WEATHER EVENTS THIS WEEK?
SELECT
	"Biome Type",
	COUNT (*) AS "Total Recoards",
	COUNT (Distinct CONCAT ("Country", "City")) AS "Locations Affected",
	COUNT (CASE WHEN "Extreme Weather Events" != 'None' then 1 end) AS "Extreme Weather Count",
	STRING_AGG(DISTINCT "Extreme Weather Events", ', ') AS "Event Types",
	ROUND(AVG("Temperature"), 1) AS "Average Temperature",
	SUM("Economic Impact Estimate") AS "Total Economic Impact Estimate",
	ROUND(AVG("Infrastructure Vulnerability Score"), 0) AS "Average Vulnearability"
FROM "Climate Change"."Combined Data"
WHERE "Date" BETWEEN '2025-03-03' and '2025-03-07'
GROUP BY "Biome Type"