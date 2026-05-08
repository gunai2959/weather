export default async function handler(req, res) {
  const { nx, ny, baseDate, baseTime } = req.query;
  const API_KEY = process.env.weather_key; // Vercel에 저장한 변수명
  const url = `http://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getUltraSrtNcst?serviceKey=${API_KEY}&numOfRows=10&pageNo=1&dataType=JSON&base_date=${baseDate}&base_time=${baseTime}&nx=${nx}&ny=${ny}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: "데이터를 가져오는데 실패했습니다." });
  }
}
