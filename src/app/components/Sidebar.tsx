import { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate } from "react-router"; 
import { useTheme } from "next-themes";
import { 
  Search,
  Sun,
  Moon,
  Monitor,
  Check,
  LogOut,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import psLogo from "../../imports/PSlogotype.svg";

// Оффсеты по оси Y для каждой иконки из общего спрайта
const NAVIGATION = [
  { name: "Главная", path: "/", iconOffset: -1 },
  { name: "Профиль", path: "/profile", iconOffset: 43 },
  { name: "Документы", path: "/documents", iconOffset: 87 },
  { name: "Мессенджер", path: "/chat", iconOffset: 131.5 },
  { name: "Компания", path: "/company", iconOffset: 175 },
  { name: "Команда", path: "/team", iconOffset: 222 },
  { name: "Зарплата", path: "/salary", iconOffset: 262 },
  { name: "Отпуск", path: "/vacation", iconOffset: 307 },
];

const SIDEBAR_STORAGE_KEY = "ps_sidebar_open";

// --- Компоненты со всеми путями ---
const InactiveIcons = () => (
  <>
    <path d="M11 3H6C5.44772 3 5 3.44772 5 4V9C5 9.55228 5.44772 10 6 10H11C11.5523 10 12 9.55228 12 9V4C12 3.44772 11.5523 3 11 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 3H17C16.4477 3 16 3.44772 16 4V9C16 9.55228 16.4477 10 17 10H22C22.5523 10 23 9.55228 23 9V4C23 3.44772 22.5523 3 22 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 14H17C16.4477 14 16 14.4477 16 15V20C16 20.5523 16.4477 21 17 21H22C22.5523 21 23 20.5523 23 20V15C23 14.4477 22.5523 14 22 14Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M11 14H6C5.44772 14 5 14.4477 5 15V20C5 20.5523 5.44772 21 6 21H11C11.5523 21 12 20.5523 12 20V15C12 14.4477 11.5523 14 11 14Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M20 65V63C20 61.9391 19.5786 60.9217 18.8284 60.1716C18.0783 59.4214 17.0609 59 16 59H10C8.93913 59 7.92172 59.4214 7.17157 60.1716C6.42143 60.9217 6 61.9391 6 63V65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M13 55C15.2091 55 17 53.2091 17 51C17 48.7909 15.2091 47 13 47C10.7909 47 9 48.7909 9 51C9 53.2091 10.7909 55 13 55Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6 110C5.46957 110 4.96086 109.789 4.58579 109.414C4.21071 109.039 4 108.53 4 108V92C4 91.4696 4.21071 90.9609 4.58579 90.5858C4.96086 90.2107 5.46957 90 6 90H14C14.3166 89.9995 14.6301 90.0616 14.9225 90.1828C15.215 90.3039 15.4806 90.4818 15.704 90.706L19.292 94.294C19.5168 94.5175 19.6952 94.7833 19.8167 95.0762C19.9382 95.369 20.0005 95.683 20 96V108C20 108.53 19.7893 109.039 19.4142 109.414C19.0391 109.789 18.5304 110 18 110H6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 90V95C14 95.2652 14.1054 95.5196 14.2929 95.7071C14.4804 95.8946 14.7348 96 15 96H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 97H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 101H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 105H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 149C22 149.53 21.7893 150.039 21.4142 150.414C21.0391 150.789 20.5304 151 20 151H6.828C6.29761 151 5.78899 151.211 5.414 151.586L3.212 153.788C3.1127 153.887 2.9862 153.955 2.84849 153.982C2.71077 154.01 2.56803 153.996 2.43831 153.942C2.30858 153.888 2.1977 153.797 2.11969 153.68C2.04167 153.564 2.00002 153.426 2 153.286V137C2 136.47 2.21071 135.961 2.58579 135.586C2.96086 135.211 3.46957 135 4 135H20C20.5304 135 21.0391 135.211 21.4142 135.586C21.7893 135.961 22 136.47 22 137V149Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 188H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 184H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 197V194C14 193.47 13.7893 192.961 13.4142 192.586C13.0391 192.211 12.5304 192 12 192C11.4696 192 10.9609 192.211 10.5858 192.586C10.2107 192.961 10 193.47 10 194V197" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6 186H4C3.46957 186 2.96086 186.211 2.58579 186.586C2.21071 186.961 2 187.47 2 188V195C2 195.53 2.21071 196.039 2.58579 196.414C2.96086 196.789 3.46957 197 4 197H20C20.5304 197 21.0391 196.789 21.4142 196.414C21.7893 196.039 22 195.53 22 195V185C22 184.47 21.7893 183.961 21.4142 183.586C21.0391 183.211 20.5304 183 20 183H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6 197V181C6 180.47 6.21071 179.961 6.58579 179.586C6.96086 179.211 7.46957 179 8 179H16C16.5304 179 17.0391 179.211 17.4142 179.586C17.7893 179.961 18 180.47 18 181V197" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 244V242C16 240.939 15.5786 239.922 14.8284 239.172C14.0783 238.421 13.0609 238 12 238H6C4.93913 238 3.92172 238.421 3.17157 239.172C2.42143 239.922 2 240.939 2 242V244" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 226.128C16.8578 226.35 17.6174 226.851 18.1597 227.552C18.702 228.253 18.9962 229.114 18.9962 230C18.9962 230.886 18.702 231.747 18.1597 232.448C17.6174 233.149 16.8578 233.65 16 233.872" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 244V242C21.9993 241.114 21.7044 240.253 21.1614 239.552C20.6184 238.852 19.8581 238.352 19 238.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 234C11.2091 234 13 232.209 13 230C13 227.791 11.2091 226 9 226C6.79086 226 5 227.791 5 230C5 232.209 6.79086 234 9 234Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 270V266.444C16 266.327 15.7893 266.214 15.4142 266.13C15.0391 266.047 14.5304 266 14 266H10C9.46957 266 8.96086 266.047 8.58579 266.13C8.21071 266.214 8 266.327 8 266.444V270" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M20 270H4C2.89543 270 2 270.895 2 272V282C2 283.105 2.89543 284 4 284H20C21.1046 284 22 283.105 22 282V272C22 270.895 21.1046 270 20 270Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="3" y1="276.5" x2="23" y2="276.5" stroke="currentColor"/>
    <rect x="10.5" y="275.5" width="3" height="3" rx="0.5" className="fill-white dark:fill-zinc-900" stroke="currentColor"/>
    <path d="M8 310V314" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 310V314" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M19 312H5C3.89543 312 3 312.895 3 314V328C3 329.105 3.89543 330 5 330H19C20.1046 330 21 329.105 21 328V314C21 312.895 20.1046 312 19 312Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 318H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 322H8.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 322H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 322H16.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 326H8.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 326H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 326H16.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </>
);

const ActiveIcons = () => (
  <>
    <path d="M16 270.5V268.444C16 268.327 15.7893 268.214 15.4142 268.13C15.0391 268.047 14.5304 268 14 268H10C9.46957 268 8.96086 268.047 8.58579 268.13C8.21071 268.214 8 268.327 8 268.444V270.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M20 270H4C2.89543 270 2 271.023 2 272.286V283.714C2 284.977 2.89543 286 4 286H20C21.1046 286 22 284.977 22 283.714V272.286C22 271.023 21.1046 270 20 270Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="3" y1="273.5" x2="23" y2="273.5" stroke="currentColor"/>
    <path d="M11 272.5H13C13.2761 272.5 13.5 272.724 13.5 273V274C13.5 274.276 13.2761 274.5 13 274.5H11C10.7239 274.5 10.5 274.276 10.5 274V273C10.5 272.724 10.7239 272.5 11 272.5Z" className="fill-white dark:fill-zinc-900" stroke="currentColor"/>
    <line x1="3" y1="278.5" x2="21" y2="278.5" stroke="currentColor"/>
    <path d="M3 278L11 276L12 278.5" stroke="currentColor"/>
    <path d="M11.5 277L14 276L15 278.5" stroke="currentColor"/>
    <path d="M11 3H6C5.44772 3 5 3.44772 5 4V9C5 9.55228 5.44772 10 6 10H11C11.5523 10 12 9.55228 12 9V4C12 3.44772 11.5523 3 11 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 3H17C16.4477 3 16 3.44772 16 4V9C16 9.55228 16.4477 10 17 10H22C22.5523 10 23 9.55228 23 9V4C23 3.44772 22.5523 3 22 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 14H17C16.4477 14 16 14.4477 16 15V20C16 20.5523 16.4477 21 17 21H22C22.5523 21 23 20.5523 23 20V15C23 14.4477 22.5523 14 22 14Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M11 14H6C5.44772 14 5 14.4477 5 15V20C5 20.5523 5.44772 21 6 21H11C11.5523 21 12 20.5523 12 20V15C12 14.4477 11.5523 14 11 14Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="16" y="3" width="7" height="7" fill="currentColor"/>
    <rect x="16" y="3" width="7" height="7" fill="currentColor"/>
    <rect x="5" y="14" width="7" height="7" fill="currentColor"/>
    <rect x="5" y="14" width="7" height="7" fill="currentColor"/>
    <path d="M20 65V63C20 61.9391 19.5786 60.9217 18.8284 60.1716C18.0783 59.4214 17.0609 59 16 59H10C8.93913 59 7.92172 59.4214 7.17157 60.1716C6.42143 60.9217 6 61.9391 6 63V65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M13 55C15.2091 55 17 53.2091 17 51C17 48.7909 15.2091 47 13 47C10.7909 47 9 48.7909 9 51C9 53.2091 10.7909 55 13 55Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M13 61L12.4142 60.4142C11.8923 59.8923 12.262 59 13 59C13.738 59 14.1077 59.8923 13.5858 60.4142L13 61L13.8321 62.2481C13.9416 62.4123 14 62.6054 14 62.8028V64.882C14 65.2607 13.786 65.607 13.4472 65.7764C13.1657 65.9172 12.8343 65.9172 12.5528 65.7764C12.214 65.607 12 65.2607 12 64.882V62.8028C12 62.6054 12.0584 62.4123 12.1679 62.2481L13 61Z" fill="currentColor"/>
    <rect x="11.0178" y="50" width="1" height="1.52118" rx="0.5" transform="rotate(0.67473 11.0178 50)" fill="currentColor"/>
    <rect x="14.0178" y="50" width="1" height="1.52118" rx="0.5" transform="rotate(0.67473 14.0178 50)" fill="currentColor"/>
    <path d="M10 97H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 101H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 105H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M4 92L4 108C4 109.105 4.89543 110 6 110H18C19.1046 110 20 109.105 20 108V92C20 90.8954 19.1046 90 18 90H6C4.89543 90 4 90.8954 4 92Z" stroke="currentColor" strokeWidth="2"/>
    <rect x="12.991" y="94.5829" width="3.55815" height="1.87732" rx="0.938661" transform="rotate(44.8411 12.991 94.5829)" fill="currentColor"/>
    <path d="M16.6518 93.993C17.0802 94.3415 17.145 94.9713 16.7964 95.3998L14.972 97.6424C14.6235 98.0709 13.9936 98.1356 13.5652 97.7871C13.1368 97.4386 13.072 96.8087 13.4205 96.3803L15.245 94.1376C15.5935 93.7092 16.2233 93.6444 16.6518 93.993Z" fill="currentColor"/>
    <path d="M22 149C22 149.53 21.7893 150.039 21.4142 150.414C21.0391 150.789 20.5304 151 20 151H6.828C6.29761 151 5.78899 151.211 5.414 151.586L3.212 153.788C3.1127 153.887 2.9862 153.955 2.84849 153.982C2.71077 154.01 2.56803 153.996 2.43831 153.942C2.30858 153.888 2.1977 153.797 2.11969 153.68C2.04167 153.564 2.00002 153.426 2 153.286V137C2 136.47 2.21071 135.961 2.58579 135.586C2.96086 135.211 3.46957 135 4 135H20C20.5304 135 21.0391 135.211 21.4142 135.586C21.7893 135.961 22 136.47 22 137V149Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="6" y="142" width="2" height="2" rx="1" fill="currentColor"/>
    <rect x="11" y="142" width="2" height="2" rx="1" fill="currentColor"/>
    <rect x="16" y="142" width="2" height="2" rx="1" fill="currentColor"/>
    <path d="M10 188H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 184H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 197V194C14 193.47 13.7893 192.961 13.4142 192.586C13.0391 192.211 12.5304 192 12 192C11.4696 192 10.9609 192.211 10.5858 192.586C10.2107 192.961 10 193.47 10 194V197" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6 186H4C3.46957 186 2.96086 186.211 2.58579 186.586C2.21071 186.961 2 187.47 2 188V195C2 195.53 2.21071 196.039 2.58579 196.414C2.96086 196.789 3.46957 197 4 197H20C20.5304 197 21.0391 196.789 21.4142 196.414C21.7893 196.039 22 195.53 22 195V185C22 184.47 21.7893 183.961 21.4142 183.586C21.0391 183.211 20.5304 183 20 183H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6 197V181C6 180.47 6.21071 179.961 6.58579 179.586C6.96086 179.211 7.46957 179 8 179H16C16.5304 179 17.0391 179.211 17.4142 179.586C17.7893 179.961 18 180.47 18 181V197" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="11" y="193" width="2" height="4" fill="currentColor"/>
    <path d="M16 244V242C16 240.939 15.5786 239.922 14.8284 239.172C14.0783 238.421 13.0609 238 12 238H6C4.93913 238 3.92172 238.421 3.17157 239.172C2.42143 239.922 2 240.939 2 242V244" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 226.128C16.8578 226.35 17.6174 226.851 18.1597 227.552C18.702 228.253 18.9962 229.114 18.9962 230C18.9962 230.886 18.702 231.747 18.1597 232.448C17.6174 233.149 16.8578 233.65 16 233.872" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 244V242C21.9993 241.114 21.7044 240.253 21.1614 239.552C20.6184 238.852 19.8581 238.352 19 238.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 234C11.2091 234 13 232.209 13 230C13 227.791 11.2091 226 9 226C6.79086 226 5 227.791 5 230C5 232.209 6.79086 234 9 234Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 240L8.41421 239.414C7.89233 238.892 8.26195 238 9 238C9.73805 238 10.1077 238.892 9.58579 239.414L9 240L9.83205 241.248C9.94156 241.412 10 241.605 10 241.803V243.882C10 244.261 9.786 244.607 9.44721 244.776C9.16569 244.917 8.83431 244.917 8.55279 244.776C8.214 244.607 8 244.261 8 243.882V241.803C8 241.605 8.05844 241.412 8.16795 241.248L9 240Z" fill="currentColor"/>
    <path d="M15 226C15.4886 225.259 15.8051 226.936 16.9405 227.684C18.0758 228.433 19.4849 228.298 18.9963 229.039C18.5077 229.781 17.1912 229.775 16.0558 229.027C14.9204 228.278 14.5114 226.741 15 226Z" fill="currentColor"/>
    <rect x="7.01782" y="229" width="1" height="1.52118" rx="0.5" transform="rotate(0.67473 7.01782 229)" fill="currentColor"/>
    <rect x="10.0178" y="229" width="1" height="1.52118" rx="0.5" transform="rotate(0.67473 10.0178 229)" fill="currentColor"/>
    <rect x="16.0178" y="229" width="1" height="1.52118" rx="0.5" transform="rotate(0.67473 16.0178 229)" fill="currentColor"/>
    <path d="M8 310V314" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="6" y="320" width="4" height="4" rx="1" fill="currentColor"/>
    <path d="M16 310V314" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M19 312H5C3.89543 312 3 312.895 3 314V328C3 329.105 3.89543 330 5 330H19C20.1046 330 21 329.105 21 328V314C21 312.895 20.1046 312 19 312Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 318H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 322H8.01" className="stroke-white dark:stroke-zinc-900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 322H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 322H16.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 326H8.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 326H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 326H16.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </>
);

export function Sidebar({ onClose }: { onClose?: () => void }) {
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  
  const [isOpen, setIsOpen] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(SIDEBAR_STORAGE_KEY);
      return saved !== null ? JSON.parse(saved) : true;
    }
    return true;
  });
  const [isHoveredLogo, setIsHoveredLogo] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showThemeSelector, setShowThemeSelector] = useState(false);
  
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
        setShowThemeSelector(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const themeOptions = [
    { id: 'light', name: 'Всегда светлый', icon: Sun },
    { id: 'dark', name: 'Всегда тёмный', icon: Moon },
    { id: 'system', name: 'Как в системе', icon: Monitor },
  ];

  const filteredNav = NAVIGATION.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const setSidebarState = (state: boolean) => {
    setIsOpen(state);
    localStorage.setItem(SIDEBAR_STORAGE_KEY, JSON.stringify(state));
  };

  return (
    <aside className={`${isOpen ? 'w-55' : 'w-20'} py-8 flex flex-col transition-all duration-300 relative z-50 h-full`}>
      
      {/* HEADER */}
      <div className="h-12 px-5 mb-6 flex items-center justify-between shrink-0">
        <div 
          className="flex items-center gap-1 relative min-w-0"
          onMouseEnter={() => setIsHoveredLogo(true)}
          onMouseLeave={() => setIsHoveredLogo(false)}
        >
          <div className="w-10 h-10 flex items-center justify-center shrink-0">
             <div className={`w-10 h-10 transition-opacity duration-300 ${isHoveredLogo && !isOpen ? 'opacity-0' : 'opacity-100'}`}>
                <img src={psLogo} alt="Logo" className="w-full h-full object-contain" />
             </div>
          </div>
          
          {isOpen && (
            <div className="flex flex-col justify-center -space-y-1 overflow-hidden ml-1 cursor-default">
              <span className="text-2xl font-bold tracking-tight text-blue-500 font-display">
                Project
              </span>
              <span className="text-[13px] font-medium text-zinc-500 dark:text-zinc-400">
                Support
              </span>
            </div>
          )}

          {!isOpen && isHoveredLogo && (
            <button 
              onClick={() => setSidebarState(true)} 
              className="absolute inset-0 flex items-center justify-center bg-zinc-200/50 dark:bg-zinc-800/80 rounded-xl backdrop-blur-md shadow-lg cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 text-zinc-600 dark:text-zinc-300" />
            </button>
          )}
        </div>

        {isOpen && (
          <button 
            onClick={() => setSidebarState(false)} 
            className="p-1.5 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 rounded-lg transition-colors text-zinc-400 shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* НАВИГАЦИЯ */}
      <nav className="flex-1 overflow-y-auto px-4 space-y-1.5 scrollbar-hide no-scrollbar">
        {filteredNav.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center h-12 gap-4 px-3 rounded-xl text-[15px] font-medium transition-all group 
              ${isActive 
                ? "text-zinc-900 dark:text-zinc-50" 
                : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300"
              } ${!isOpen && 'justify-center px-0'}`
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative w-6 h-6 shrink-0 flex items-center justify-center">
                  
                  {/* Неактивная иконка (плавно исчезает при активности) */}
                  <svg 
                    viewBox={`0 ${item.iconOffset} 26 26`} 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                    className={`absolute inset-0 w-full h-full text-current transition-opacity duration-500 ${isActive ? 'opacity-0' : 'opacity-100'}`}
                  >
                    <InactiveIcons />
                  </svg>
                  
                  {/* Активная иконка (плавно появляется при активности) */}
                  <svg 
                    viewBox={`0 ${item.iconOffset} 26 26`} 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                    className={`absolute inset-0 w-full h-full text-current transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}
                  >
                    <ActiveIcons />
                  </svg>

                </div>

                {isOpen && <span className="truncate leading-none">{item.name}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* ФУТЕР */}
      <div className="px-3 pt-4 relative" ref={menuRef}>
        
        {/* POPOVER (Всплывающее меню) */}
        {showUserMenu && (
          <div className={`absolute bottom-full left-4 right-4 mb-4 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200 ${!isOpen && 'w-56 left-16'}`}>
            {!showThemeSelector ? (
              <div className="p-1.5 space-y-1">
                <button 
                  onClick={() => setShowThemeSelector(true)}
                  className="w-full flex items-center justify-between p-3 text-sm rounded-xl hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 transition-colors"
                >
                  <div className="flex items-center gap-3 text-zinc-700 dark:text-zinc-200">
                    <Monitor className="w-4 h-4 text-zinc-500" />
                    <span>Внешний вид</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-zinc-400" />
                </button>
                <button 
                  onClick={() => navigate("/login")}
                  className="w-full flex items-center gap-3 p-3 text-sm text-red-500 rounded-xl hover:bg-red-500/10 transition-colors font-medium"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Выйти</span>
                </button>
              </div>
            ) : (
              <div className="p-1.5 space-y-1">
                {themeOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => { setTheme(opt.id); setShowUserMenu(false); setShowThemeSelector(false); }}
                    className="w-full flex items-center justify-between p-3 text-sm rounded-xl hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 transition-colors"
                  >
                    <div className="flex items-center gap-3 text-zinc-700 dark:text-zinc-200">
                      <opt.icon className={`w-4 h-4 ${theme === opt.id ? 'text-blue-500' : 'text-zinc-500'}`} />
                      <span className={theme === opt.id ? 'text-blue-500 font-medium' : ''}>{opt.name}</span>
                    </div>
                    {theme === opt.id && <Check className="w-4 h-4 text-blue-500" />}
                  </button>
                ))}
                <div className="h-px bg-zinc-200 dark:bg-zinc-800 my-1 mx-2" />
                <button 
                  onClick={() => setShowThemeSelector(false)}
                  className="w-full p-2 text-[11px] text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors text-center"
                >
                  Назад
                </button>
              </div>
            )}
          </div>
        )}

        {/* КНОПКА ПРОФИЛЯ */}
        <button 
          onClick={() => { setShowUserMenu(!showUserMenu); setShowThemeSelector(false); }}
          className={`w-full flex items-center gap-3 p-2 rounded-xl transition-all group ${
            showUserMenu ? 'bg-zinc-200/50 dark:bg-zinc-800/50' : 'hover:bg-zinc-200/30 dark:hover:bg-zinc-800/30'
          } ${!isOpen && 'justify-center'}`}
        >
          <div className="relative shrink-0">
            <img 
              src="https://images.unsplash.com/photo-1554765345-6ad6a5417cde?w=100" 
              className="w-9 h-9 rounded-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all"
            />
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-zinc-50 dark:border-zinc-950 rounded-full" />
          </div>

          {isOpen && (
            <div className="flex flex-col text-left min-w-0 flex-1">
              <span className="text-sm font-semibold truncate text-zinc-900 dark:text-zinc-100">Алексей С.</span>
              <span className="text-[10px] text-zinc-500 uppercase tracking-tighter font-bold">Админ</span>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
}