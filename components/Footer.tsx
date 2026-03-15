"use client";

interface FooterProps {
  fetchedAt: string | null;
}

export default function Footer({ fetchedAt }: FooterProps) {
  const cacheAge = fetchedAt
    ? Math.round((Date.now() - new Date(fetchedAt).getTime()) / 1000)
    : null;

  return (
    <footer className="border-t border-gray-800 pt-4 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
        <div>
          Data provided by{" "}
          <span className="text-gray-400">CoinGecko</span> free API.
          Cached for 5 minutes.
        </div>
        {cacheAge !== null && (
          <div>
            Cache age: {cacheAge < 60 ? `${cacheAge}s` : `${Math.floor(cacheAge / 60)}m ${cacheAge % 60}s`}
          </div>
        )}
      </div>
    </footer>
  );
}
