CREATE TABLE IF NOT EXISTS beigebox_web_counts (
  day TEXT NOT NULL,
  source TEXT NOT NULL,
  event TEXT NOT NULL,
  count INTEGER NOT NULL,
  PRIMARY KEY (day, source, event)
);
