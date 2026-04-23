import React, { useState, useEffect } from 'react';

function App() {
  const [regulations, setRegulations] = useState([]);
  const [loading, setLoading] = useState(true);

  // Backend se data fetch karo
  useEffect(() => {
    fetch('http://localhost:9090/api/regulations')
      .then(res => res.json())
      .then(data => {
        setRegulations(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error:', err);
        setLoading(false);
      });
  }, []);

  // Urgency ke hisaab se color
  const getUrgencyColor = (score) => {
    if (score >= 8) return 'bg-red-100 text-red-800';
    if (score >= 5) return 'bg-yellow-100 text-yellow-800';
    return 'bg-green-100 text-green-800';
  };

 const triggerScrape = () => {
    fetch('http://localhost:9090/api/regulations/scrape', {
      method: 'POST'
    }).then(() => {
      alert('Scraping started! Page will refresh in 30 seconds.');
      // 30 second baad automatically data reload karega
      setTimeout(() => {
        fetch('http://localhost:9090/api/regulations')
          .then(res => res.json())
          .then(data => setRegulations(data));
      }, 30000);
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-teal-500"></div>
            <h1 className="text-xl font-semibold text-gray-900">RegRadar</h1>
            <span className="text-sm text-gray-500">Saudi Regulation Intelligence</span>
          </div>
          <button
            onClick={triggerScrape}
            className="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-teal-700"
          >
            Scrape Now
          </button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-8">

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-sm text-gray-500">Total Regulations</p>
            <p className="text-2xl font-semibold text-gray-900">{regulations.length}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-sm text-gray-500">High Urgency</p>
            <p className="text-2xl font-semibold text-red-600">
              {regulations.filter(r => r.urgencyScore >= 8).length}
            </p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-sm text-gray-500">Sources</p>
            <p className="text-2xl font-semibold text-gray-900">ZATCA · MISA</p>
          </div>
        </div>

        {/* Regulations List */}
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Latest Regulations</h2>

        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : (
          <div className="flex flex-col gap-4">
            {regulations.map(reg => (
              <div key={reg.id}
                className="bg-white rounded-xl border border-gray-200 p-5 hover:border-gray-300">

                {/* Top row */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded">
                      {reg.source}
                    </span>
                    <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                      {reg.sector}
                    </span>
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded ${getUrgencyColor(reg.urgencyScore)}`}>
                    Urgency {reg.urgencyScore}/10
                  </span>
                </div>

                {/* Arabic title */}
                <p className="text-right text-gray-900 font-medium mb-2" dir="rtl">
                  {reg.titleArabic}
                </p>

                {/* English summary */}
                <p className="text-sm text-gray-600 mb-3">
                  {reg.summaryEnglish}
                </p>

                {/* Bottom */}
                <div className="text-xs text-gray-400">
                  Scraped: {new Date(reg.scrapedAt).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;