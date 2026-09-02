import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        // Navbar
        shop: 'SHOP',
        cart: 'CART',
        login: 'LOGIN',
        account: 'ACCOUNT',

        // Homepage
        newCollection: 'NEW COLLECTION 2026',
        premium: 'PREMIUM MEN\'S ATTIRE',
        shopNow: 'SHOP NOW',
        newIn: 'NEW IN',

        // Products
        allProducts: 'ALL PRODUCTS',
        all: 'ALL',

        // Product Detail
        color: 'COLOR',
        size: 'SIZE',
        addToCart: 'ADD TO CART',
        loading: 'LOADING...',

        // Cart
        yourCart: 'YOUR CART',
        emptyCart: 'YOUR CART IS EMPTY',
        remove: 'REMOVE',
        subtotal: 'SUBTOTAL',
        shipping: 'SHIPPING',
        total: 'TOTAL',
        checkout: 'CHECKOUT',
        payViaMpesa: 'PAY VIA MPESA PAYBILL',

        // Checkout
        checkoutTitle: 'CHECKOUT',
        contact: 'CONTACT',
        delivery: 'DELIVERY',
        ship: 'SHIP',
        pickup: 'PICKUP',
        shippingMethod: 'SHIPPING METHOD',
        payment: 'PAYMENT',
        billingAddress: 'BILLING ADDRESS',
        sameAsShipping: 'Same as shipping address',
        firstName: 'FIRST NAME',
        lastName: 'LAST NAME',
        phone: 'PHONE NUMBER',
        address: 'ADDRESS',
        city: 'CITY',
        country: 'COUNTRY / REGION',
        mpesaPhone: 'M-PESA PHONE NUMBER',
        payNow: 'PAY VIA MPESA',
        whatsappQuote: 'WHATSAPP US FOR SHIPPING QUOTE',

        // Login
        createAccount: 'CREATE ACCOUNT',
        loginTitle: 'LOGIN',
        email: 'EMAIL',
        password: 'PASSWORD',
        fullName: 'FULL NAME',
        noAccount: 'DON\'T HAVE AN ACCOUNT? REGISTER',
        haveAccount: 'ALREADY HAVE AN ACCOUNT? LOGIN',

        // Account
        myAccount: 'MY ACCOUNT',
        logout: 'LOGOUT',
        orderHistory: 'ORDER HISTORY',
        noOrders: 'NO ORDERS YET',
        name: 'NAME',
      }
    },
    fr: {
      translation: {
        // Navbar
        shop: 'BOUTIQUE',
        cart: 'PANIER',
        login: 'CONNEXION',
        account: 'MON COMPTE',

        // Homepage
        newCollection: 'NOUVELLE COLLECTION 2026',
        premium: 'VÊTEMENTS HOMME PREMIUM',
        shopNow: 'ACHETER',
        newIn: 'NOUVEAUTÉS',

        // Products
        allProducts: 'TOUS LES PRODUITS',
        all: 'TOUT',

        // Product Detail
        color: 'COULEUR',
        size: 'TAILLE',
        addToCart: 'AJOUTER AU PANIER',
        loading: 'CHARGEMENT...',

        // Cart
        yourCart: 'VOTRE PANIER',
        emptyCart: 'VOTRE PANIER EST VIDE',
        remove: 'SUPPRIMER',
        subtotal: 'SOUS-TOTAL',
        shipping: 'LIVRAISON',
        total: 'TOTAL',
        checkout: 'COMMANDER',
        payViaMpesa: 'PAYER VIA MPESA',

        // Checkout
        checkoutTitle: 'PAIEMENT',
        contact: 'CONTACT',
        delivery: 'LIVRAISON',
        ship: 'EXPÉDIER',
        pickup: 'RETRAIT',
        shippingMethod: 'MODE DE LIVRAISON',
        payment: 'PAIEMENT',
        billingAddress: 'ADRESSE DE FACTURATION',
        sameAsShipping: 'Identique à l\'adresse de livraison',
        firstName: 'PRÉNOM',
        lastName: 'NOM',
        phone: 'NUMÉRO DE TÉLÉPHONE',
        address: 'ADRESSE',
        city: 'VILLE',
        country: 'PAYS / RÉGION',
        mpesaPhone: 'NUMÉRO M-PESA',
        payNow: 'PAYER VIA MPESA',
        whatsappQuote: 'WHATSAPP POUR UN DEVIS',

        // Login
        createAccount: 'CRÉER UN COMPTE',
        loginTitle: 'CONNEXION',
        email: 'E-MAIL',
        password: 'MOT DE PASSE',
        fullName: 'NOM COMPLET',
        noAccount: 'PAS DE COMPTE? S\'INSCRIRE',
        haveAccount: 'DÉJÀ UN COMPTE? SE CONNECTER',

        // Account
        myAccount: 'MON COMPTE',
        logout: 'DÉCONNEXION',
        orderHistory: 'HISTORIQUE DES COMMANDES',
        noOrders: 'AUCUNE COMMANDE',
        name: 'NOM',
      }
    },
    sw: {
      translation: {
        // Navbar
        shop: 'DUKA',
        cart: 'KIKAPU',
        login: 'INGIA',
        account: 'AKAUNTI',

        // Homepage
        newCollection: 'MKUSANYIKO MPYA 2026',
        premium: 'MAVAZI YA KIUME YA HALI YA JUU',
        shopNow: 'NUNUA SASA',
        newIn: 'MAPYA',
        // Products
        allProducts: 'BIDHAA ZOTE',
        all: 'ZOTE',

        // Product Detail
        color: 'RANGI',
        size: 'UKUBWA',
        addToCart: 'ONGEZA KWENYE KIKAPU',
        loading: 'INAPAKIA...',

        // Cart
        yourCart: 'KIKAPU CHAKO',
        emptyCart: 'KIKAPU CHAKO KIKO TUPU',
        remove: 'ONDOA',
        subtotal: 'JUMLA NDOGO',
        shipping: 'USAFIRISHAJI',
        total: 'JUMLA',
        checkout: 'LIPIA',
        payViaMpesa: 'LIPIA KUPITIA MPESA',

        // Checkout
        checkoutTitle: 'MALIPO',
        contact: 'MAWASILIANO',
        delivery: 'UTOAJI',
        ship: 'TUMA',
        pickup: 'CHUKUA',
        shippingMethod: 'NJIA YA UTOAJI',
        payment: 'MALIPO',
        billingAddress: 'ANWANI YA MALIPO',
        sameAsShipping: 'Sawa na anwani ya utoaji',
        firstName: 'JINA LA KWANZA',
        lastName: 'JINA LA MWISHO',
        phone: 'NAMBARI YA SIMU',
        address: 'ANWANI',
        city: 'MJI',
        country: 'NCHI / MKOA',
        mpesaPhone: 'NAMBARI YA M-PESA',
        payNow: 'LIPIA KUPITIA MPESA',
        whatsappQuote: 'WASILIANA NASI KWA WHATSAPP',

        // Login
        createAccount: 'FUNGUA AKAUNTI',
        loginTitle: 'INGIA',
        email: 'BARUA PEPE',
        password: 'NYWILA',
        fullName: 'JINA KAMILI',
        noAccount: 'HUNA AKAUNTI? JISAJILI',
        haveAccount: 'UNA AKAUNTI? INGIA',

        // Account
        myAccount: 'AKAUNTI YANGU',
        logout: 'TOKA',
        orderHistory: 'HISTORIA YA MAAGIZO',
        noOrders: 'HAKUNA MAAGIZO BADO',
        name: 'JINA',
      }
    }
  },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
})

export default i18n