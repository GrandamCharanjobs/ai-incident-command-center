exports.handler = async (event) => {
  console.log('Alert received:', JSON.stringify(event, null, 2));
  
  const alertData = {
    source: 'prometheus',
    severity: event.severity || 'critical',
    service: event.service || 'api-gateway',
    title: event.message || 'High CPU detected',
    description: 'Microservice outage detected',
    status: 'firing',
    raw_payload: JSON.stringify(event)
  };
  
  const response = await fetch(
    'https://app.base44.com/api/apps/6993a89c1a86c722ff3ee72c/entities/Alert',
    {
      method: 'POST',
      headers: {
        'api_key': '305f6400e42d438eaaaa5265b2aa4167',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(alertData)
    }
  );
  
  const result = await response.json();
  console.log('Base44 Alert created:', result);
  
  return {
    statusCode: 200,
    body: JSON.stringify({ 
      alertId: result.id || 'created',
      base44Url: 'https://app.base44.com/apps/6993a89c1a86c722ff3ee72c/dashboard'
    })
  };
};
