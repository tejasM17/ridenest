INSERT INTO drivers (
  id,
  first_name,
  last_name,
  profile_image_url,
  car_image_url,
  car_seats,
  rating
)
VALUES
  (1, 'James', 'Wilson', 'https://ucarecdn.com/dae59f69-2c1f-48c3-a883-017bcf0f9950/-/preview/1000x666/', 'https://ucarecdn.com/a2dc52b2-8bf7-4e49-9a36-3ffb5229ed02/-/preview/465x466/', 4, 4.80),
  (2, 'David', 'Brown', 'https://ucarecdn.com/6ea6d83d-ef1a-483f-9106-837a3a5b3f67/-/preview/1000x666/', 'https://ucarecdn.com/a3872f80-c094-409c-82f8-c9ff38429327/-/preview/930x932/', 5, 4.60),
  (3, 'Michael', 'Johnson', 'https://ucarecdn.com/0330d85c-232e-4c30-bd04-e5e4d0e3d688/-/preview/826x822/', 'https://ucarecdn.com/289764fb-55b6-4427-b1d1-f655987b4a14/-/preview/930x932/', 4, 4.70),
  (4, 'Robert', 'Green', 'https://ucarecdn.com/fdfc54df-9d24-40f7-b7d3-6f391561c0db/-/preview/626x417/', 'https://ucarecdn.com/b6fb3b55-7676-4ff3-8484-fb115e268d32/-/preview/930x932/', 4, 4.90)
ON CONFLICT (id) DO UPDATE SET
  first_name = EXCLUDED.first_name,
  last_name = EXCLUDED.last_name,
  profile_image_url = EXCLUDED.profile_image_url,
  car_image_url = EXCLUDED.car_image_url,
  car_seats = EXCLUDED.car_seats,
  rating = EXCLUDED.rating;

SELECT setval(
  pg_get_serial_sequence('drivers', 'id')::regclass,
  COALESCE((SELECT MAX(id) FROM drivers), 1),
  EXISTS (SELECT 1 FROM drivers)
);
