import React from 'react';
import { Link } from 'react-router-dom';

const navData = [
    {
        title: 'Medical News & Guidelines',
        type: 'mega',
        columns: [
            [
                { label: 'Anesthesiology', href: '#' },
                { label: 'Cardiology and CTVS', href: '#' },
                { label: 'Critical Care', href: '#' },
                { label: 'Dentistry', href: '#' },
                { label: 'Dermatology', href: '#' },
                { label: 'Diabetes and Endocrinology', href: '#' }
            ],
            [
                { label: 'ENT', href: '#' },
                { label: 'Gastroenterology', href: '#' },
                { label: 'Medicine', href: '#' },
                { label: 'Nephrology', href: '#' },
                { label: 'Neurology', href: '#' }
            ],
            [
                { label: 'Obstetrics-Gynaecology', href: '#' },
                { label: 'Oncology', href: '#' },
                { label: 'Ophthalmology', href: '#' },
                { label: 'Orthopaedics', href: '#' },
                { label: 'Pediatrics-Neonatology', href: '#' }
            ],
            [
                { label: 'Psychiatry', href: '#' },
                { label: 'Pulmonology', href: '#' },
                { label: 'Radiology', href: '#' },
                { label: 'Surgery', href: '#' },
                { label: 'Urology', href: '#' },
                { label: 'Laboratory Medicine', href: '#' }
            ],
            [
                { label: 'Diet', href: '#', highlight: true },
                { label: 'Nursing', href: '#', highlight: true },
                { label: 'Paramedical', href: '#', highlight: true },
                { label: 'Physiotherapy', href: '#', highlight: true }
            ]
        ]
    },
    {
        title: 'Health News',
        type: 'mega',
        columns: [
            [
                { label: 'Doctor News', href: '#' },
                { label: 'Government Policies', href: '#' }
            ],
            [
                { label: 'Hospital & Diagnostics', href: '#' },
                { label: 'International Health News', href: '#' }
            ],
            [
                { label: 'Medical Organization News', href: '#' },
                { label: 'Medico Legal News', href: '#' }
            ],
            [
                { label: 'NBE News', href: '#' },
                { label: 'NMC News', href: '#' }
            ]
        ]
    },
    {
        title: 'Fact Check',
        type: 'mega',
        columns: [
            [
                { label: 'Bone Health Fact Check', href: '#' },
                { label: 'Brain Health Fact Check', href: '#' },
                { label: 'Cancer Related Fact Check', href: '#' },
                { label: 'Child Care Fact Check', href: '#' }
            ],
            [
                { label: 'Dental and oral health fact check', href: '#' },
                { label: 'Diabetes and metabolic health fact check', href: '#' },
                { label: 'Diet and Nutrition Fact Check', href: '#' },
                { label: 'Eye and ENT Care Fact Check', href: '#' }
            ],
            [
                { label: 'Fitness fact check', href: '#' },
                { label: 'Gut health fact check', href: '#' },
                { label: 'Heart health fact check', href: '#' },
                { label: 'Kidney health fact check', href: '#' }
            ],
            [
                { label: 'Medical education fact check', href: '#' },
                { label: 'Men\'s health fact check', href: '#' },
                { label: 'Respiratory fact check', href: '#' },
                { label: 'Skin and hair care fact check', href: '#' }
            ],
            [
                { label: 'Vaccine and Immunization fact check', href: '#' },
                { label: 'Women\'s health fact check', href: '#' }
            ]
        ]
    },
    {
        title: 'AYUSH',
        type: 'dropdown',
        items: [
            { label: 'Ayurveda', href: '#' },
            { label: 'Homeopathy', href: '#' },
            { label: 'Siddha', href: '#' },
            { label: 'Unani', href: '#' },
            { label: 'Yoga', href: '#' }
        ]
    },
    {
        title: 'State News',
        type: 'mega',
        columns: [
            [
                { label: 'Andaman and Nicobar Islands', href: '#' },
                { label: 'Andhra Pradesh', href: '#' },
                { label: 'Arunachal Pradesh', href: '#' },
                { label: 'Assam', href: '#' },
                { label: 'Bihar', href: '#' },
                { label: 'Nagaland', href: '#' },
                { label: 'Odisha', href: '#' },
                { label: 'Puducherry', href: '#' },
                { label: 'Punjab', href: '#' },
                { label: 'Rajasthan', href: '#' }
            ],
            [
                { label: 'Chandigarh', href: '#' },
                { label: 'Chattisgarh', href: '#' },
                { label: 'Dadra and Nagar Haveli', href: '#' },
                { label: 'Daman and Diu', href: '#' },
                { label: 'Delhi', href: '#' },
                { label: 'Sikkim', href: '#' },
                { label: 'Tamil Nadu', href: '#' },
                { label: 'Telangana', href: '#' },
                { label: 'Tripura', href: '#' },
                { label: 'Uttar Pradesh', href: '#' }
            ],
            [
                { label: 'Goa', href: '#' },
                { label: 'Gujarat', href: '#' },
                { label: 'Haryana', href: '#' },
                { label: 'Himachal Pradesh', href: '#' },
                { label: 'Jammu & Kashmir', href: '#' },
                { label: 'Uttrakhand', href: '#' },
                { label: 'West Bengal', href: '#' }
            ],
            [
                { label: 'Jharkhand', href: '#' },
                { label: 'Karnataka', href: '#' },
                { label: 'Kerala', href: '#' },
                { label: 'Ladakh', href: '#' },
                { label: 'Lakshadweep', href: '#' }
            ],
            [
                { label: 'Madhya Pradesh', href: '#' },
                { label: 'Maharashtra', href: '#' },
                { label: 'Manipur', href: '#' },
                { label: 'Meghalaya', href: '#' },
                { label: 'Mizoram', href: '#' }
            ]
        ]
    },
    { title: 'Medical Education', type: 'dropdown', items: [{ label: 'Colleges', href: '#' }, { label: 'Exams', href: '#' }] },
    { title: 'Industry', type: 'dropdown', items: [{ label: 'Pharma', href: '#' }, { label: 'Devices', href: '#' }] },
    { title: 'MDTV', type: 'dropdown', items: [{ label: 'Videos', href: '#' }, { label: 'Interviews', href: '#' }] }
];

const NavigationBar = () => {
    return (
        <nav className="nav-container">
            <div className="container">
                <ul className="nav-list">
                    {navData.map((nav, index) => (
                        <li
                            key={index}
                            className={`nav-item ${nav.type === 'mega' ? 'has-mega-menu' : ''} ${!nav.type ? 'no-dropdown' : ''}`}
                        >
                            <Link to={nav.title === 'Fact Check' ? '/fact-check' : '#'} className="nav-link">
                                {nav.title}
                            </Link>

                            {nav.type === 'dropdown' && (
                                <div className="dropdown-menu">
                                    {nav.items.map((item, idx) => (
                                        <a key={idx} href={item.href} className="dropdown-item">
                                            {item.label}
                                        </a>
                                    ))}
                                </div>
                            )}

                            {nav.type === 'mega' && (
                                <div className="mega-menu">
                                    {nav.columns.map((col, colIdx) => (
                                        <div key={colIdx} className="mega-menu-column">
                                            {col.map((item, itemIdx) => (
                                                <a
                                                    key={itemIdx}
                                                    href={item.href}
                                                    className={`mega-menu-item ${item.highlight ? 'highlight' : ''}`}
                                                >
                                                    {item.label}
                                                </a>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </li>
                    ))}
                    <div className="search-icon">🔍</div>
                </ul>
            </div>
        </nav>
    );
};

export default NavigationBar;
