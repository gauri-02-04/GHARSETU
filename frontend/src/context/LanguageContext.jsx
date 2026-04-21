import React, { createContext, useState, useContext, useEffect } from 'react';

const translations = {
    en: {
        home: "Home",
        buy: "Buy",
        rent: "Rent",
        sell: "Sell",
        login: "Login",
        signup: "Sign Up",
        properties: "Properties",
        dashboard: "Dashboard",
        logout: "Logout",
        hero_title: "Find Your Perfect Home in Maharashtra",
        hero_subtitle: "Explore thousands of verified properties across Mumbai, Pune, Nagpur, Nashik, and more.",
        search_city: "All Cities",
        search_type: "All Types",
        search_budget: "Any Budget",
        search_btn: "Search",
        featured_title: "✨ Featured Verified Properties",
        budget_title: "💰 Budget Friendly (Under 50 Lacs)",
        no_budget: "No budget-friendly properties found right now.",
        verified: "Verified",
        add_property: "Sell / Rent your Property",
        prop_title: "Property Title",
        prop_price: "Price (₹)",
        prop_city: "City",
        prop_area: "Area / Locality",
        prop_bhk: "BHK Type",
        prop_purpose: "Purpose",
        prop_desc: "Description",
        prop_image: "Image URL (Optional)",
        prop_contact: "Contact Details",
        list_btn: "List Property"
    },
    hi: {
        home: "होम",
        buy: "खरीदें",
        rent: "किराए पर लें",
        sell: "बेचें",
        login: "लॉग इन",
        signup: "साइन अप",
        properties: "संपत्ति",
        dashboard: "डैशबोर्ड",
        logout: "लॉग आउट",
        hero_title: "महाराष्ट्र में अपना आदर्श घर खोजें",
        hero_subtitle: "मुंबई, पुणे, नागपुर, नासिक और अधिक शहरों में हजारों सत्यापित संपत्तियों का अन्वेषण करें।",
        search_city: "सभी शहर",
        search_type: "सभी प्रकार",
        search_budget: "कोई भी बजट",
        search_btn: "खोजें",
        featured_title: "✨ विशेष सत्यापित संपत्तियां",
        budget_title: "💰 बजट अनुकूल (50 लाख से कम)",
        no_budget: "अभी कोई बजट-अनुकूल संपत्ति नहीं मिली।",
        verified: "सत्यापित",
        add_property: "अपनी संपत्ति बेचें / किराए पर दें",
        prop_title: "संपत्ति का शीर्षक",
        prop_price: "कीमत (₹)",
        prop_city: "शहर",
        prop_area: "इलाका / क्षेत्र",
        prop_bhk: "बीएचके प्रकार",
        prop_purpose: "उद्देश्य",
        prop_desc: "विवरण",
        prop_image: "छवि यूआरएल (वैकल्पिक)",
        prop_contact: "संपर्क विवरण",
        list_btn: "संपत्ति सूचीबद्ध करें"
    },
    mr: {
        home: "मुख्यपृष्ठ",
        buy: "खरेदी करा",
        rent: "भाड्याने घ्या",
        sell: "विक्री करा",
        login: "लॉगिन",
        signup: "साइन अप",
        properties: "मालमत्ता",
        dashboard: "डॅशबोर्ड",
        logout: "बाहेर पडा",
        hero_title: "महाराष्ट्रातील तुमचे परिपूर्ण घर शोधा",
        hero_subtitle: "मुंबई, पुणे, नागपूर, नाशिक आणि अधिक शहरांमधील हजारो सत्यापित मालमत्ता एक्सप्लोर करा.",
        search_city: "सर्व शहरे",
        search_type: "सर्व प्रकार",
        search_budget: "कोणतेही बजेट",
        search_btn: "शोधा",
        featured_title: "✨ विशेष सत्यापित मालमत्ता",
        budget_title: "💰 बजेट अनुकूल (५० लाखांपेक्षा कमी)",
        no_budget: "सध्या बजेट-अनुकूल मालमत्ता सापडली नाही.",
        verified: "सत्यापित",
        add_property: "तुमची मालमत्ता विका / भाड्याने द्या",
        prop_title: "मालमत्तेचे शीर्षक",
        prop_price: "किंमत (₹)",
        prop_city: "शहर",
        prop_area: "परिसर / क्षेत्र",
        prop_bhk: "बीएचके प्रकार",
        prop_purpose: "उद्देश",
        prop_desc: "वर्णन",
        prop_image: "इमेज URL (पर्यायी)",
        prop_contact: "संपर्क तपशील",
        list_btn: "मालमत्ता सूचीबद्ध करा"
    }
};

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('en');

    useEffect(() => {
        const storedLang = localStorage.getItem('language');
        if (storedLang) {
            setLanguage(storedLang);
        }
    }, []);

    const changeLanguage = (lang) => {
        setLanguage(lang);
        localStorage.setItem('language', lang);
    };

    const t = (key) => {
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, changeLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useTranslation = () => useContext(LanguageContext);
