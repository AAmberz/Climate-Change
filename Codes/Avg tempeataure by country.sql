--Avg tempeataure by country
SELECT "Country",
	AVG ("Temperature") as Avg_Temperature
FROM "Climate Change"."Combined Data"
GROUP BY "Country"
ORDER BY Avg_Temperature DESC;