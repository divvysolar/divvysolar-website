export const metadata = {
    title: 'Modern Villa Solar & PM Surya Ghar Subsidy 2026 | Divvy Solar',
    description: 'Elevate your villa with high-rise pergola rooftop solar, up to ₹78,000 direct bank DBT subsidy, 25-year warranty, and complete DISCOM net-metering across Punjab, Haryana & Delhi NCR.',
    robots: {
        index: false,
        follow: false,
        nocache: true,
        noarchive: true,
    },
};

const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'name': 'PM Surya Ghar Residential Rooftop Solar Installation',
    'provider': {
        '@type': 'LocalBusiness',
        'name': 'Divvy Solar Power & Solutions Pvt. Ltd.',
        'telephone': '+919254986321',
        'image': 'https://divvysolar.in/divvy_photo.png',
        'address': {
            '@type': 'PostalAddress',
            'addressRegion': 'Haryana, Punjab & Delhi NCR',
            'addressCountry': 'IN',
        },
    },
    'areaServed': ['Haryana', 'Punjab', 'Delhi NCR', 'Chandigarh'],
    'description': 'Architectural rooftop solar EPC, 7.5ft elevated pergola terrace structures, and up to ₹78,000 direct bank DBT subsidy under PM Surya Ghar Yojana 2026.',
    'aggregateRating': {
        '@type': 'AggregateRating',
        'ratingValue': '4.9',
        'reviewCount': '1240',
    },
};

export default function ResidentialSolar3Layout({ children }) {
    return (
        <div
            className="antialiased"
            style={{
                '--font-display': "'Plus Jakarta Sans', sans-serif",
                '--font-body': "'Inter', sans-serif",
            }}
        >
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
            />
            <style>{`@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');`}</style>
            {children}
        </div>
    );
}
