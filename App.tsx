import React, { useState } from 'react';
import { generateLogo } from './services/geminiService';
import Spinner from './components/Spinner';

const Card: React.FC<{
  title: string;
  step: number;
  children: React.ReactNode;
}> = ({ title, step, children }) => (
  <div className={`bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-2xl ring-1 ring-white/10`}>
    <div className="flex items-center mb-6">
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-indigo-600 text-white font-bold text-lg mr-4">{step}</div>
      <h2 className="text-2xl font-bold text-white tracking-tight">{title}</h2>
    </div>
    <div className="space-y-6">{children}</div>
  </div>
);

const App: React.FC = () => {
  const [description, setDescription] = useState<string>('');
  const [logoImageUrl, setLogoImageUrl] = useState<string | null>(null);
  const [isLoadingLogo, setIsLoadingLogo] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateLogo = async () => {
    if (!description) {
      setError('Please enter a description for your logo.');
      return;
    }
    setError(null);
    setIsLoadingLogo(true);
    setLogoImageUrl(null);

    try {
      const imageUrl = await generateLogo(description);
      setLogoImageUrl(imageUrl);
    } catch (err) {
      console.error(err);
      setError('Failed to generate logo. Please try again.');
    } finally {
      setIsLoadingLogo(false);
    }
  };

  return (
    <div className="min-h-screen bg-dots-pattern bg-gray-900 font-sans p-4 sm:p-6 md:p-8">
      <main className="max-w-3xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
            AI Logo Designer
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Turn your ideas into stunning logos for your brand.
          </p>
        </header>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg relative mb-6" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        <div className="space-y-8">
          <Card title="Design Your Logo" step={1}>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">
                Describe your company or brand
              </label>
              <textarea
                id="description"
                rows={4}
                className="w-full bg-gray-900/50 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                placeholder="e.g., A tech startup focused on renewable energy..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <button
              onClick={handleGenerateLogo}
              disabled={isLoadingLogo || !description}
              className="w-full flex justify-center items-center bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-900/50 disabled:cursor-not-allowed transition-colors duration-300"
            >
              {isLoadingLogo ? <><Spinner /> Generating...</> : 'Generate Logo'}
            </button>
            
            {logoImageUrl && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-2">Your Logo:</h3>
                <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700 flex justify-center">
                  <img src={logoImageUrl} alt="Generated logo" className="max-w-full h-auto max-h-64 rounded-md" />
                </div>
              </div>
            )}
          </Card>
        </div>
      </main>
    </div>
  );
};

export default App;