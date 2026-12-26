import { useState } from 'react';

// Demo sign-in only: it hides the pages but does not protect the server.
const EMAIL = 'demo@salesforecast.local';
const PASSWORD = 'demo12345';

export default function Gate({ children }) {
  const [inside, setInside] = useState(sessionStorage.getItem('demo') === '1');
  const [email, setEmail] = useState(EMAIL);
  const [password, setPassword] = useState(PASSWORD);
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (email.trim().toLowerCase() !== EMAIL || password !== PASSWORD) return setError('Email or password is incorrect.');
    sessionStorage.setItem('demo', '1');
    setInside(true);
  };
  const signOut = () => { sessionStorage.removeItem('demo'); setInside(false); };

  if (inside) return (
    <>
      {children}
      <button onClick={signOut} className="fixed bottom-4 right-4 rounded-full bg-[#0F2F26] px-5 py-3 text-sm font-bold text-white shadow-xl">Sign out</button>
    </>
  );

  const field = 'mt-1 w-full rounded-xl border border-gray-300 px-4 py-3';
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <aside className="bg-[#0F2F26] p-10 lg:p-16 text-white flex flex-col justify-center">
        <p className="text-xl font-bold text-[#E8A33D]">SalesForecast AI</p>
        <h1 className="mt-6 text-4xl lg:text-6xl font-bold leading-tight">Know what next week will sell.</h1>
        <p className="mt-5 text-lg text-[#C5D8CE]">Forecast daily grocery sales and test promotion plans.</p>
      </aside>
      <main className="flex items-center justify-center bg-[#EEF2EF] p-8">
        <form onSubmit={submit} className="w-full max-w-sm space-y-4">
          <h2 className="text-3xl font-bold">Welcome back</h2>
          <label className="block font-semibold">Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
          </label>
          <label className="block font-semibold">Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className={field} />
          </label>
          {error && <p role="alert" className="text-red-700">{error}</p>}
          <button className="w-full rounded-xl bg-[#1F7A55] py-3 font-bold text-white hover:bg-[#186343]">Sign in</button>
        </form>
      </main>
    </div>
  );
}
