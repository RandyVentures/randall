SELECT day AS utc_day, source,
  SUM(CASE WHEN event='view' THEN count ELSE 0 END) AS page_loads,
  SUM(CASE WHEN event='hero' THEN count ELSE 0 END) AS main_clicks,
  SUM(CASE WHEN event='sticky' THEN count ELSE 0 END) AS sticky_clicks,
  SUM(CASE WHEN event IN ('hero','sticky') THEN count ELSE 0 END) AS store_clicks
FROM beigebox_web_counts
WHERE source <> 'qa' AND day >= date('now','-13 days')
GROUP BY day, source ORDER BY day DESC, source;
