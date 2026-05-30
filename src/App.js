import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const SOUNDS = {
  'Vine Boom': 'https://www.myinstants.com/media/sounds/vine-boom.mp3',
  'Bruh': 'https://www.myinstants.com/media/sounds/bruh.mp3',
  'Sad Violin': 'https://www.myinstants.com/media/sounds/sad-violin.mp3',
  'Fart': 'https://www.myinstants.com/media/sounds/fart.mp3',
  'Airhorn': 'https://www.myinstants.com/media/sounds/air-horn.mp3',
  'Wow': 'https://www.myinstants.com/media/sounds/wow.mp3',
  'Nope': 'https://www.myinstants.com/media/sounds/nope.mp3',
  'Oof': 'https://www.myinstants.com/media/sounds/oof.mp3',
  'Rizz': 'https://www.myinstants.com/media/sounds/bruh.mp3',
  'Sussy': 'https://www.myinstants.com/media/sounds/among-us-role-reveal.mp3',
  'No No No': 'https://www.myinstants.com/media/sounds/no-no-no.mp3',
  'Windows XP': 'https://www.myinstants.com/media/sounds/windows-xp-error.mp3',
  'Emotional': 'https://www.myinstants.com/media/sounds/emotional-damage.mp3',
  'Taco Bell': 'https://www.myinstants.com/media/sounds/taco-bell-bong.mp3',
  'Ha': 'https://www.myinstants.com/media/sounds/nelson-ha.mp3',
  'Dramatic': 'https://www.myinstants.com/media/sounds/dramatic-chipmunk.mp3',
};

function App() {
  const [memes, setMemes] = useState([]);
  const [selected, setSelected] = useState(null);
  const [topText, setTopText] = useState('');
  const [bottomText, setBottomText] = useState('');
  const [generatedMeme, setGeneratedMeme] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeSound, setActiveSound] = useState('Vine Boom');
  const [search, setSearch] = useState('');

  useEffect(() => {
    axios.get('https://api.imgflip.com/get_memes')
      .then(res => {
        setMemes(res.data.data.memes);
        setSelected(res.data.data.memes[0]);
      });
  }, []);

  const playSound = (name) => {
    const audio = new Audio(SOUNDS[name]);
    audio.play().catch(() => {});
    setActiveSound(name);
  };

  const generateMeme = async () => {
    if (!selected) return;
    setLoading(true);
    try {
      const res = await axios.post(
        `https://api.imgflip.com/caption_image`,
        null,
        {
          params: {
            template_id: selected.id,
            username: 'MunaGrg',
            password: 'munugurung17!',
            text0: topText,
            text1: bottomText,
          }
        }
      );
      if (res.data.success) {
        setGeneratedMeme(res.data.data.url);
        playSound(activeSound);
      }
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  const downloadMeme = () => {
    const link = document.createElement('a');
    link.href = generatedMeme;
    link.download = 'meme.jpg';
    link.target = '_blank';
    link.click();
  };

  const filtered = memes.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header>
        <h1>😂 Meme Generator</h1>
        <p>Create dank memes in seconds</p>
      </header>

      <div className="main">

        {/* LEFT — meme picker */}
        <div className="panel left-panel">
          <h2>Choose Template</h2>
          <input
            className="search"
            placeholder="🔍 Search memes..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className="meme-grid">
            {filtered.slice(0, 50).map(meme => (
              <div
                key={meme.id}
                className={`meme-thumb ${selected?.id === meme.id ? 'active' : ''}`}
                onClick={() => { setSelected(meme); setGeneratedMeme(''); }}
              >
                <img src={meme.url} alt={meme.name} />
                <p>{meme.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — editor */}
        <div className="panel right-panel">
          <h2>Customize</h2>

          {selected && (
            <div className="preview">
              <img src={selected.url} alt={selected.name} />
              <p className="meme-name">{selected.name}</p>
            </div>
          )}

          <input
            placeholder="Top text..."
            value={topText}
            onChange={e => setTopText(e.target.value)}
          />
          <input
            placeholder="Bottom text..."
            value={bottomText}
            onChange={e => setBottomText(e.target.value)}
          />

          {/* Sound picker */}
          <h3>🔊 Meme Sound</h3>
          <div className="sounds">
            {Object.keys(SOUNDS).map(sound => (
              <button
                key={sound}
                className={`sound-btn ${activeSound === sound ? 'active' : ''}`}
                onClick={() => playSound(sound)}
              >
                {sound}
              </button>
            ))}
          </div>

          <button
            className="generate-btn"
            onClick={generateMeme}
            disabled={loading}
          >
            {loading ? '⏳ Generating...' : '🚀 Generate Meme!'}
          </button>

          {/* Generated meme */}
          {generatedMeme && (
            <div className="result">
              <h3>Your Meme! 🎉</h3>
              <img src={generatedMeme} alt="generated meme" />
              <button className="download-btn" onClick={downloadMeme}>
                ⬇️ Download Meme
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;