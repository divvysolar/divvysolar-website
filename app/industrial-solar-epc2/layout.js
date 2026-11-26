export const metadata = {
    title: 'Power Your Industry. Reduce Your Bills. Grow Your Profits | Divvy Solar',
    description: 'Trusted by 2,000+ clients across Haryana and Punjab for reliable industrial solar solutions. Switch to solar with Divvy Solar and start saving on factory electricity costs.',
    robots: {
        index: false,
        follow: false,
        nocache: true,
        noarchive: true,
    },
};

export default function IndustrialSolarEpc2Layout({ children }) {
    return (
        <div
            className="antialiased"
            style={{
                '--font-space-grotesk': "'Space Grotesk', sans-serif",
                '--font-inter': "'Inter', sans-serif",
            }}
        >
            <style>{`@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap');`}</style>
            {children}
        </div>
    );
}

