--Which city ecperiencing extreme weather events this week and what are their economic and population impacts?
SELECT 
	"Country",
	"City",
	"Extreme Weather Events",
	COUNT (*)"Event Type",
	ROUND(avg("Temperature"),1) AS "Average Temperature",
	SUM ("Population Exposure") AS "Total Population Exposure",
	SUM ("Economic Impact Estimate") AS "Total Economic Impact",
	ROUND (avg("Infrastructure Vulnerability Score"),0) AS "Average Vulnerability"
FROM "Climate Change"."Combined Data" 
WHERE "Date" BETWEEN '2025-03-03' AND '2025-03-07'
AND "Extreme Weather Events" != 'None'
GROUP BY "Country", "City", "Extreme Weather Events"
ORDER BY "Total Economic Impact" Desc;