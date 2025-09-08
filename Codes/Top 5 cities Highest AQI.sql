--what are the top 5 cities with the highest air quality and their associate risks?
SELECT
	"Country",
	"City",
	ROUND(AVG("Air Quality Index"), 0) AS "Average AQI",
	COUNT (*) AS "Days Above 200 AQI",
	SUM ("Population Exposure") AS "Total Population Exposure",
	ROUND (AVG ("Temperature"), 1) AS "Average Temperature"
FROM "Climate Change"."Combined Data"
WHERE "Date" BETWEEN '2025-03-03' and '2025-03-07'
GROUP BY "Country", "City"
HAVING AVG("Air Quality Index") > 100
ORDER BY "Average AQI"
limit 5;