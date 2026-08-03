const API_KEY = "AIzaSyAw6LFUa5k-ba47gcdRASWoEHNnAPVMkD0";

export async function geocodificarEndereco(endereco) {
  const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
    endereco
  )}&key=${API_KEY}`;

  const res = await fetch(url);
  const data = await res.json();

  if (data.status !== "OK" || !data.results?.length) return null;

  const { lat, lng } = data.results[0].geometry.location;
  return { latitude: lat, longitude: lng };
}
