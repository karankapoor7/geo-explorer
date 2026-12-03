/** Symbol or short code printed on the drawn banknote for each currency (by the name used in countries.json). */
export const currencySymbols: Record<string, string> = {
  'Afghani': '؋', 'Algerian dinar': 'DA', 'Argentine peso': '$', 'Ariary': 'Ar', 'Australian dollar': '$',
  'Bahamian dollar': '$', 'Bahraini dinar': 'BD', 'Baht': '฿', 'Balboa': 'B/.', 'Barbadian dollar': '$',
  'Belarusian ruble': 'Br', 'Belize dollar': '$', 'Birr': 'Br', 'Boliviano': 'Bs', 'Bolívar': 'Bs',
  'Brunei dollar': '$', 'Burundian franc': 'FBu', 'Canadian dollar': '$', 'Cape Verdean escudo': '$',
  'Cedi': '₵', 'Central African CFA franc': 'FCFA', 'Chilean peso': '$', 'Colombian peso': '$', 'Colón': '₡',
  'Comorian franc': 'CF', 'Congolese franc': 'FC', 'Convertible mark': 'KM', 'Cuban peso': '$',
  'Czech koruna': 'Kč', 'Córdoba': 'C$', 'Dalasi': 'D', 'Danish krone': 'kr', 'Djiboutian franc': 'Fdj',
  'Dobra': 'Db', 'Dominican peso': '$', 'Dram': '֏', 'East Caribbean dollar': '$', 'Egyptian pound': '£',
  'Euro': '€', 'Fijian dollar': '$', 'Forint': 'Ft', 'Gourde': 'G', 'Guaraní': '₲', 'Guinean franc': 'FG',
  'Guyanese dollar': '$', 'Hryvnia': '₴', 'Icelandic króna': 'kr', 'Indian rupee': '₹', 'Iranian rial': '﷼',
  'Iraqi dinar': 'ID', 'Jamaican dollar': '$', 'Jordanian dinar': 'JD', 'Kenyan shilling': 'KSh', 'Kina': 'K',
  'Kip': '₭', 'Kuwaiti dinar': 'KD', 'Kwanza': 'Kz', 'Kyat': 'K', 'Lari': '₾', 'Lebanese pound': 'LL',
  'Lek': 'L', 'Lempira': 'L', 'Leone': 'Le', 'Liberian dollar': '$', 'Libyan dinar': 'LD', 'Lilangeni': 'E',
  'Loti': 'L', 'Macedonian denar': 'ден', 'Malawian kwacha': 'MK', 'Manat': '₼', 'Mauritian rupee': '₨',
  'Metical': 'MT', 'Mexican peso': '$', 'Moldovan leu': 'L', 'Moroccan dirham': 'DH', 'Naira': '₦', 'Nakfa': 'Nfk',
  'Namibian dollar': '$', 'Nepalese rupee': 'रू', 'New Taiwan dollar': 'NT$', 'New Zealand dollar': '$',
  'New shekel': '₪', 'Ngultrum': 'Nu', 'North Korean won': '₩', 'Norwegian krone': 'kr', 'Omani rial': 'RO',
  'Ouguiya': 'UM', 'Pakistani rupee': '₨', 'Paʻanga': 'T$', 'Philippine peso': '₱', 'Pound sterling': '£',
  'Pula': 'P', 'Qatari riyal': 'QR', 'Quetzal': 'Q', 'Rand': 'R', 'Real': 'R$', 'Renminbi (yuan)': '¥',
  'Riel': '៛', 'Ringgit': 'RM', 'Romanian leu': 'lei', 'Rufiyaa': 'Rf', 'Rupiah': 'Rp', 'Russian ruble': '₽',
  'Rwandan franc': 'FRw', 'Saudi riyal': '﷼', 'Serbian dinar': 'дин', 'Seychellois rupee': '₨',
  'Singapore dollar': '$', 'Sol': 'S/', 'Solomon Islands dollar': '$', 'Som': 'с', 'Somali shilling': 'Sh',
  'Somoni': 'SM', 'South Korean won': '₩', 'South Sudanese pound': '£', 'Sri Lankan rupee': 'Rs',
  'Sudanese pound': '£', 'Surinamese dollar': '$', 'Swedish krona': 'kr', 'Swiss franc': 'Fr', 'Syrian pound': '£',
  'Taka': '৳', 'Tanzanian shilling': 'TSh', 'Tenge': '₸', 'Trinidad and Tobago dollar': '$',
  'Tunisian dinar': 'DT', 'Turkish lira': '₺', 'Turkmen manat': 'm', 'Tögrög': '₮', 'Tālā': 'WS$',
  'UAE dirham': 'Dh', 'US dollar': '$', 'Ugandan shilling': 'USh', 'Uruguayan peso': '$', 'Uzbek som': 'soʻm',
  'Vatu': 'VT', 'West African CFA franc': 'FCFA', 'Yemeni rial': '﷼', 'Yen': '¥', 'Zambian kwacha': 'K',
  'Zimbabwe Gold': 'ZiG', 'Złoty': 'zł', 'Đồng': '₫',
};

/** A typical banknote value to print, so the note looks real. */
export function noteValue(name: string): string {
  const big = ['Rupiah', 'Đồng', 'Iranian rial', 'Kip', 'Guaraní', 'Leone', 'Uzbek som', 'Guinean franc', 'Ariary',
    'Lebanese pound', 'Syrian pound', 'Riel', 'Colombian peso', 'Tögrög', 'Burundian franc', 'Dobra'];
  if (big.includes(name)) return '10000';
  if (['Yen', 'South Korean won', 'Chilean peso', 'Hryvnia', 'Forint', 'Naira', 'Kyat'].includes(name)) return '1000';
  return name.includes('dinar') || name.includes('rial') ? '20' : '100';
}
