exports.handler = async (event) => {
  const query = event.queryStringParameters.q;

  if (!query) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Country name required" })
    };
  }

  try {
    const response = await fetch(
      `https://api.restcountries.com/countries/v5?q=${encodeURIComponent(query)}&limit=12`,
      {
        headers: {
          Authorization: `Bearer ${process.env.REST_COUNTRIES_API_KEY}`
        }
      }
    );

    const data = await response.json();

    return {
      statusCode: response.status,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Country search failed" })
    };
  }
};
