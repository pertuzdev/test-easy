const addressBook = [
  {
    id: 'AF',
    name: 'Afghanistan',
    postal: '[0-9]{4}',
  },
  {
    id: 'AL',
    name: 'Albania',
    postal: '(120|122)[0-9]{2}',
  },
  {
    id: 'DZ',
    name: 'Algeria',
    postal: '[0-9]{5}',
  },
  {
    id: 'AS',
    name: 'American Samoa',
    postal: '[0-9]{5}',
  },
  {
    id: 'AD',
    name: 'Andorra',
    postal: '[0-9]{5}',
  },
  {
    id: 'AO',
    name: 'Angola',
  },
  {
    id: 'AI',
    name: 'Anguilla',
    postal: 'AI-2640',
  },
  {
    id: 'AG',
    name: 'Antigua and Barbuda',
  },
  {
    id: 'AR',
    name: 'Argentina',
    postal: '[A-Z]{1}[0-9]{4}[A-Z]{3}',
  },
  {
    id: 'AM',
    name: 'Armenia',
    postal: '[0-9]{4}',
  },
  {
    id: 'AW',
    name: 'Aruba',
  },
  {
    id: 'AU',
    name: 'Australia',
    postal: '[0-9]{4}',
  },
  {
    id: 'AT',
    name: 'Austria',
    postal: '[0-9]{4}',
  },
  {
    id: 'AZ',
    name: 'Azerbaijan',
    postal: '[0-9]{4}',
  },
  {
    id: 'BS',
    name: 'Bahamas',
  },
  {
    id: 'BH',
    name: 'Bahrain',
  },
  {
    id: 'BD',
    name: 'Bangladesh',
    postal: '[0-9]{4}',
  },
  {
    id: 'BB',
    name: 'Barbados',
    postal: 'BB[0-9]{5}',
  },
  {
    id: 'BY',
    name: 'Belarus',
    postal: '[0-9]{6}',
  },
  {
    id: 'BE',
    name: 'Belgium',
    postal: '[0-9]{4}',
  },
  {
    id: 'BZ',
    name: 'Belize',
  },
  {
    id: 'BJ',
    name: 'Benin',
  },
  {
    id: 'BM',
    name: 'Bermuda',
    postal: '[A-Z]{2}[0-9]{2}',
  },
  {
    id: 'BT',
    name: 'Bhutan',
    postal: '[0-9]{5}',
  },
  {
    id: 'BO',
    name: 'Bolivia',
  },
  {
    id: 'BQ',
    name: 'Bonaire',
  },
  {
    id: 'BA',
    name: 'Bosnia and Herzegovina',
    postal: '[0-9]{5}',
  },
  {
    id: 'BW',
    name: 'Botswana',
  },
  {
    id: 'BR',
    name: 'Brazil',
    postal: '[0-9]{5}-[0-9]{3}',
  },
  {
    id: 'BN',
    name: 'Brunei',
    postal: '[A-Z]{2}[0-9]{4}',
  },
  {
    id: 'BG',
    name: 'Bulgaria',
    postal: '[0-9]{4}',
  },
  {
    id: 'BF',
    name: 'Burkina Faso',
  },
  {
    id: 'BI',
    name: 'Burundi',
  },
  {
    id: 'KH',
    name: 'Cambodia',
    postal: '[0-9]{5}',
  },
  {
    id: 'CM',
    name: 'Cameroon',
  },
  {
    id: 'CA',
    name: 'Canada',
    postal: '[A-Z][0-9][A-Z] ?[0-9][A-Z][0-9]',
  },
  {
    id: 'CI',
    name: 'Canary Islands',
    postal: '[0-9]{5}',
  },
  {
    id: 'CV',
    name: 'Cape Verde',
    postal: '[0-9]{4}',
  },
  {
    id: 'KY',
    name: 'Cayman Islands',
    postal: '[A-Z]{2}[0-9]-[0-9]{4}',
  },
  {
    id: 'CF',
    name: 'Central African Republic',
  },
  {
    id: 'TD',
    name: 'Chad',
  },
  {
    id: 'CI',
    name: 'Channel Islands',
    postal: '[A-Z]{2}[0-9]{2}',
  },
  {
    id: 'CL',
    name: 'Chile',
    postal: '[0-9]{7}',
  },
  {
    id: 'CN',
    name: "China, People's Republic",
    postal: '[0-9]{6}',
  },
  {
    id: 'CO',
    name: 'Colombia',
    postal: '[0-9]{6}',
  },
  {
    id: 'KM',
    name: 'Comoros',
  },
  {
    id: 'CG',
    name: 'Congo',
  },
  {
    id: 'CD',
    name: 'Congo, The Democratic Republic of',
  },
  {
    id: 'CK',
    name: 'Cook Islands',
  },
  {
    id: 'CR',
    name: 'Costa Rica',
    postal: '[0-9]{5}',
  },
  {
    id: 'CI',
    name: "Côte d'Ivoire",
  },
  {
    id: 'HR',
    name: 'Croatia',
    postal: '[0-9]{5}',
  },
  {
    id: 'CU',
    name: 'Cuba',
    postal: '[0-9]{5}',
  },
  {
    id: 'CW',
    name: 'Curacao',
  },
  {
    id: 'CY',
    name: 'Cyprus',
    postal: '[0-9]{4}',
  },
  {
    id: 'CZ',
    name: 'Czech Republic',
    postal: '[0-9]{3} [0-9]{2}',
  },
  {
    id: 'DK',
    name: 'Denmark',
    postal: '[0-9]{5}',
  },
  {
    id: 'DJ',
    name: 'Djibouti',
  },
  {
    id: 'DM',
    name: 'Dominica',
  },
  {
    id: 'DO',
    name: 'Dominican Republic',
    postal: '[0-9]{5}',
  },
  {
    id: 'TL',
    name: 'East Timor',
  },
  {
    id: 'EC',
    name: 'Ecuador',
    postal: '[0-9]{6}',
  },
  {
    id: 'EG',
    name: 'Egypt',
    postal: '[0-9]{5}',
  },
  {
    id: 'SV',
    name: 'El Salvador',
    postal: '[0-9]{4}',
  },
  {
    id: 'ER',
    name: 'Eritrea',
  },
  {
    id: 'EE',
    name: 'Estonia',
    postal: '[0-9]{5}',
  },
  {
    id: 'ET',
    name: 'Ethiopia',
    postal: '[0-9]{4}',
  },
  {
    id: 'FK',
    name: 'Falkland Islands',
    postal: 'FIQQ 1ZZ',
  },
  {
    id: 'FO',
    name: 'Faroe Islands',
    postal: '[0-9]{3}',
  },
  {
    id: 'FJ',
    name: 'Fiji',
  },
  {
    id: 'FI',
    name: 'Finland',
    postal: '[0-9]{5}',
  },
  {
    id: 'FR',
    name: 'France',
    postal: '[0-9]{5}',
  },
  {
    id: 'PF',
    name: 'French Polynesia',
    postal: '987[0-9]{2}',
    range: ['98700', '98790'],
  },
  {
    id: 'GA',
    name: 'Gabon',
  },
  {
    id: 'GM',
    name: 'Gambia',
  },
  {
    id: 'GE',
    name: 'Georgia',
  },
  {
    id: 'DE',
    name: 'Germany',
    postal: '[0-9]{5}',
  },
  {
    id: 'GH',
    name: 'Ghana',
  },
  {
    id: 'GI',
    name: 'Gibraltar',
    postal: 'GX11 1AA',
  },
  {
    id: 'GR',
    name: 'Greece',
    postal: '[0-9]{3} [0-9]{2}',
  },
  {
    id: 'GL',
    name: 'Greenland',
    postal: '[0-9]{4}',
  },
  {
    id: 'GD',
    name: 'Grenada',
  },
  {
    id: 'GP',
    name: 'Guadeloupe',
    postal: '971[0-9]{2}',
    range: ['97100', '97190'],
  },
  {
    id: 'GU',
    name: 'Guam',
    postal: '\\d{5}(?:[-\\s]\\d{4})?',
    range: ['96910', '96932'],
  },
  {
    id: 'GT',
    name: 'Guatemala',
    postal: '[0-9]{5}',
  },
  {
    id: 'GG',
    name: 'Guernsey',
    postal:
      '([Gg][Ii][Rr] 0[Aa]{2})|((([A-Za-z][0-9]{1,2})|(([A-Za-z][A-Ha-hJ-Yj-y][0-9]{1,2})|(([A-Za-z][0-9][A-Za-z])|([A-Za-z][A-Ha-hJ-Yj-y][0-9][A-Za-z]?))))\\s?[0-9][A-Za-z]{2})',
  },
  {
    id: 'GW',
    name: 'Guinea-Bissau',
    postal: '[0-9]{4}',
  },
  {
    id: 'GQ',
    name: 'Guinea-Equatorial',
  },
  {
    id: 'GN',
    name: 'Guinea Republic',
    postal: '[0-9]{3}',
  },
  {
    id: 'GY',
    name: 'Guyana (British)',
  },
  {
    id: 'GF',
    name: 'Guyana (French)',
    postal: '973[0-9]{2}',
    range: ['97300', '97390'],
  },
  {
    id: 'HT',
    name: 'Haiti',
    postal: '[0-9]{4}',
  },
  {
    id: 'HN',
    name: 'Honduras',
    postal: '[0-9]{5}',
  },
  {
    id: 'HK',
    name: 'Hong Kong',
  },
  {
    id: 'HU',
    name: 'Hungary',
    postal: '[0-9]{4}',
  },
  {
    id: 'IS',
    name: 'Iceland',
    postal: '[0-9]{3}',
  },
  {
    id: 'IN',
    name: 'India',
    postal: '[1-9][0-9]{5}',
  },
  {
    id: 'ID',
    name: 'Indonesia',
    postal: '[0-9]{5}',
  },
  {
    id: 'IR',
    name: 'Iran',
    postal: '[0-9]{5}',
  },
  {
    id: 'IQ',
    name: 'Iraq',
    postal: '[0-9]{5}',
  },
  {
    id: 'IE',
    name: 'Ireland, Republic of',
    postal: '(?:^[AC-FHKNPRTV-Y][0-9]{2}|D6W)[ -]?[0-9AC-FHKNPRTV-Y]{4}$',
  },
  {
    id: 'FK',
    name: 'Islas Malvinas',
    postal: 'FIQQ 1ZZ',
  },
  {
    id: 'IL',
    name: 'Israel',
    postal: '[0-9]{5}|[0-9]{7}',
  },
  {
    id: 'IT',
    name: 'Italy',
    postal: '[0-9]{5}',
  },
  {
    id: 'CI',
    name: 'Ivory Coast',
  },
  {
    id: 'JM',
    name: 'Jamaica',
  },
  {
    id: 'JP',
    name: 'Japan',
    postal: '[0-9]{3}-[0-9]{4}',
  },
  {
    id: 'JE',
    name: 'Jersey',
    postal:
      '([Gg][Ii][Rr] 0[Aa]{2})|((([A-Za-z][0-9]{1,2})|(([A-Za-z][A-Ha-hJ-Yj-y][0-9]{1,2})|(([A-Za-z][0-9][A-Za-z])|([A-Za-z][A-Ha-hJ-Yj-y][0-9][A-Za-z]?))))\\s?[0-9][A-Za-z]{2})',
  },
  {
    id: 'JO',
    name: 'Jordan',
    postal: '[0-9]{5}',
  },
  {
    id: 'KZ',
    name: 'Kazakhstan',
    postal: '[0-9]{6}',
  },
  {
    id: 'KE',
    name: 'Kenya',
    postal: '[0-9]{5}',
  },
  {
    id: 'KI',
    name: 'Kiribati',
  },
  {
    id: 'KR',
    name: 'Korea, Republic of',
    postal: '[0-9]{5}',
  },
  {
    id: 'KP',
    name: 'Korea, The D.P.R of',
  },
  {
    id: 'XK',
    name: 'Kosovo',
    postal: '[0-9]{5}',
  },
  {
    id: 'KW',
    name: 'Kuwait',
    postal: '[0-9]{5}',
  },
  {
    id: 'KG',
    name: 'Kyrgyzstan',
    postal: '[0-9]{6}',
  },
  {
    id: 'LA',
    name: 'Laos',
    postal: '[0-9]{5}',
  },
  {
    id: 'LV',
    name: 'Latvia',
    postal: 'LV-[0-9]{4}',
  },
  {
    id: 'LB',
    name: 'Lebanon',
    postal: '[0-9]{4} [0-9]{4}',
  },
  {
    id: 'LS',
    name: 'Lesotho',
    postal: '[0-9]{3}',
  },
  {
    id: 'LR',
    name: 'Liberia',
    postal: '[0-9]{4}',
  },
  {
    id: 'LY',
    name: 'Libya',
  },
  {
    id: 'LI',
    name: 'Liechtenstein',
    postal: '[0-9]{4}',
    range: ['9485', '9498'],
  },
  {
    id: 'LT',
    name: 'Lithuania',
    postal: 'LT-[0-9]{5}',
  },
  {
    id: 'LU',
    name: 'Luxembourg',
    postal: '[0-9]{4}',
  },
  {
    id: 'MO',
    name: 'Macau',
  },
  {
    id: 'MK',
    name: 'Macedonia, Republic of',
    postal: '[0-9]{4}',
  },
  {
    id: 'MG',
    name: 'Madagascar',
    postal: '[0-9]{3}',
  },
  {
    id: 'MW',
    name: 'Malawi',
  },
  {
    id: 'MY',
    name: 'Malaysia',
    postal: '[0-9]{5}',
  },
  {
    id: 'MV',
    name: 'Maldives',
    postal: '[0-9]{5}',
  },
  {
    id: 'ML',
    name: 'Mali',
  },
  {
    id: 'MT',
    name: 'Malta',
    postal: '[A-Z]{3} [0-9]{4}',
  },
  {
    id: 'MH',
    name: 'Marshall Islands',
    postal: '\\d{5}(?:[-\\s]\\d{4})?',
    range: ['96960', '96970'],
  },
  {
    id: 'MQ',
    name: 'Martinique',
    postal: '972[0-9]{2}',
    range: ['97200', '97290'],
  },
  {
    id: 'MR',
    name: 'Mauritania',
  },
  {
    id: 'MU',
    name: 'Mauritius',
    postal: '[0-9]{5}',
  },
  {
    id: 'YT',
    name: 'Mayotte',
    postal: '976[0-9]{2}',
    range: ['97600', '97690'],
  },
  {
    id: 'MX',
    name: 'Mexico',
    postal: '[0-9]{5}',
  },
  {
    id: 'MD',
    name: 'Moldova, Republic of',
    postal: 'MD-?[0-9]{4}',
  },
  {
    id: 'MC',
    name: 'Monaco',
    postal: '980[0-9]{2}',
  },
  {
    id: 'MN',
    name: 'Mongolia',
    postal: '[0-9]{5}',
  },
  {
    id: 'ME',
    name: 'Montenegro',
    postal: '[0-9]{5}',
  },
  {
    id: 'MS',
    name: 'Montserrat',
    postal: 'MSR [0-9]{4}',
    range: ['MSR 1110', 'MSR 1350'],
  },
  {
    id: 'MA',
    name: 'Morocco',
    postal: '[0-9]{5}',
  },
  {
    id: 'MZ',
    name: 'Mozambique',
    postal: '[0-9]{4}',
  },
  {
    id: 'MM',
    name: 'Myanmar',
    postal: '[0-9]{5}',
  },
  {
    id: 'NA',
    name: 'Namibia',
  },
  {
    id: 'NR',
    name: 'Nauru',
  },
  {
    id: 'NP',
    name: 'Nepal',
    postal: '[0-9]{5}',
  },
  {
    id: 'NL',
    name: 'Netherlands',
    postal: '(?:NL-)?(\\d{4})\\s*([A-Z]{2})',
  },
  {
    id: 'NC',
    name: 'New Caledonia',
    postal: '988[0-9]{2}',
    range: ['96950', '96952'],
  },
  {
    id: 'NZ',
    name: 'New Zealand',
    postal: '[0-9]{4}',
  },
  {
    id: 'NI',
    name: 'Nicaragua',
  },
  {
    id: 'NE',
    name: 'Niger',
    postal: '[0-9]{4}',
  },
  {
    id: 'NG',
    name: 'Nigeria',
    postal: '[0-9]{6}',
  },
  {
    id: 'NU',
    name: 'Niue',
  },
  {
    id: 'MP',
    name: 'Northern Mariana Islands',
    postal: '^\\d{5}(?:[-\\s]\\d{4})?$',
  },
  {
    id: 'NO',
    name: 'Norway',
    postal: '[0-9]{4}',
  },
  {
    id: 'OM',
    name: 'Oman',
    postal: '[0-9]{3}',
  },
  {
    id: 'PK',
    name: 'Pakistan',
    postal: '[0-9]{5}',
  },
  {
    id: 'PW',
    name: 'Palau',
    postal: '\\d{5}(?:[-\\s]\\d{4})?',
  },
  {
    id: 'PA',
    name: 'Panama',
    postal: '[0-9]{4}',
  },
  {
    id: 'PG',
    name: 'Papua New Guinea',
    postal: '[0-9]{3}',
  },
  {
    id: 'PY',
    name: 'Paraguay',
    postal: '[0-9]{4}',
  },
  {
    id: 'PE',
    name: 'Peru',
    postal: '[0-9]{5}',
  },
  {
    id: 'PH',
    name: 'Philippines',
    postal: '[0-9]{4}',
  },
  {
    id: 'PL',
    name: 'Poland',
    postal: '[0-9]{2}-[0-9]{3}',
  },
  {
    id: 'PT',
    name: 'Portugal',
    postal: '[0-9]{4}-[0-9]{3}',
  },
  {
    id: 'PR',
    name: 'Puerto Rico',
    postal: '\\d{5}(?:[-\\s]\\d{4})?',
  },
  {
    id: 'QA',
    name: 'Qatar',
  },
  {
    id: 'RE',
    name: 'Réunion',
    postal: '974[0-9]{2}',
    range: ['97400', '97490'],
  },
  {
    id: 'RO',
    name: 'Romania',
    postal: '[0-9]{6}',
  },
  {
    id: 'RU',
    name: 'Russian Federation',
    postal: '[0-9]{6}',
  },
  {
    id: 'RW',
    name: 'Rwanda',
  },
  {
    id: 'MP',
    name: 'Saipan',
    postal: '96950',
  },
  {
    id: 'WS',
    name: 'Samoa',
    postal: 'WS[0-9]{4}',
  },
  {
    id: 'ST',
    name: 'Sao Tome and Principe',
  },
  {
    id: 'SA',
    name: 'Saudi Arabia',
    postal: '[0-9]{5}(-[0-9]{4})?',
  },
  {
    id: 'SN',
    name: 'Senegal',
    postal: '[0-9]{5}',
  },
  {
    id: 'RS',
    name: 'Serbia',
    postal: '[0-9]{5}',
  },
  {
    id: 'SC',
    name: 'Seychelles',
  },
  {
    id: 'SL',
    name: 'Sierra Leone',
  },
  {
    id: 'SG',
    name: 'Singapore',
    postal: '[0-9]{6}',
  },
  {
    id: 'SK',
    name: 'Slovakia',
    postal: '[0-9]{3} [0-9]{2}',
  },
  {
    id: 'SI',
    name: 'Slovenia',
    postal: '[0-9]{4}',
  },
  {
    id: 'SB',
    name: 'Solomon Islands',
  },
  {
    id: 'SO',
    name: 'Somalia',
    postal: '[A-Z]{2} [0-9]{5}',
  },
  {
    id: 'ZA',
    name: 'South Africa',
    postal: '[0-9]{4}',
  },
  {
    id: 'SS',
    name: 'South Sudan',
  },
  {
    id: 'ES',
    name: 'Spain',
    postal: '[0-9]{5}',
  },
  {
    id: 'LK',
    name: 'Sri Lanka',
    postal: '[0-9]{4}',
  },
  {
    id: 'BL',
    name: 'St. Barthélemy',
    postal: '[0-9]{5}',
    range: ['97100', '97190'],
  },
  {
    id: 'VI',
    name: 'St. Croix',
    postal: '[0-9]{5}',
  },
  {
    id: 'SE',
    name: 'St. Eustatius',
  },
  {
    id: 'SH',
    name: 'St. Helena',
    postal: 'STHL 1ZZ',
  },
  {
    id: 'AG',
    name: 'St. John',
    postal: '\\d{5}(?:[-\\s]\\d{4})?',
  },
  {
    id: 'KN',
    name: 'St. Kitts and Nevis',
    postal: '[A-Z]{2}[0-9]{4}',
  },
  {
    id: 'LC',
    name: 'St. Lucia',
    postal: '[A-Z]{2}[0-9]{2} [0-9]{3}',
  },
  {
    id: 'SX',
    name: 'St. Maarten',
  },
  {
    id: 'VI',
    name: 'St. Thomas',
  },
  {
    id: 'VC',
    name: 'St. Vincent and the Grenadines',
    postal: 'VC[0-9]{4}',
  },
  {
    id: 'SD',
    name: 'Sudan',
    postal: '[0-9]{5}',
  },
  {
    id: 'SR',
    name: 'Suriname',
  },
  {
    id: 'SZ',
    name: 'Swaziland',
    postal: '[A-Z]{1}[0-9]{3}',
  },
  {
    id: 'SE',
    name: 'Sweden',
    postal: '[0-9]{3} [0-9]{2}',
  },
  {
    id: 'CH',
    name: 'Switzerland',
    postal: '[0-9]{4}',
  },
  {
    id: 'SY',
    name: 'Syria',
  },
  {
    id: 'PF',
    name: 'Tahiti',
    postal: '[0-9]{5}',
  },
  {
    id: 'TW',
    name: 'Taiwan',
    postal: '[0-9]{3}(-[0-9]{2})?',
  },
  {
    id: 'TZ',
    name: 'Tanzania',
    postal: '[0-9]{5}',
  },
  {
    id: 'TH',
    name: 'Thailand',
    postal: '[0-9]{5}',
  },
  {
    id: 'TG',
    name: 'Togo',
  },
  {
    id: 'TO',
    name: 'Tonga',
  },
  {
    id: 'VG',
    name: 'Tortola',
    postal: 'VG[0-9]{4}',
  },
  {
    id: 'TT',
    name: 'Trinidad and Tobago',
    postal: '[0-9]{6}',
  },
  {
    id: 'TN',
    name: 'Tunisia',
    postal: '[0-9]{4}',
  },
  {
    id: 'TR',
    name: 'Turkey',
    postal: '[0-9]{5}',
  },
  {
    id: 'TM',
    name: 'Turkmenistan',
    postal: '[0-9]{6}',
  },
  {
    id: 'TC',
    name: 'Turks and Caicos Islands',
    postal: 'TKCA 1ZZ',
  },
  {
    id: 'TV',
    name: 'Tuvalu',
  },
  {
    id: 'UG',
    name: 'Uganda',
  },
  {
    id: 'UA',
    name: 'Ukraine',
    postal: '[0-9]{5}',
  },
  {
    id: 'AE',
    name: 'United Arab Emirates',
  },
  {
    id: 'GB',
    name: 'United Kingdom',
    postal:
      '([Gg][Ii][Rr] 0[Aa]{2})|((([A-Za-z][0-9]{1,2})|(([A-Za-z][A-Ha-hJ-Yj-y][0-9]{1,2})|(([A-Za-z][0-9][A-Za-z])|([A-Za-z][A-Ha-hJ-Yj-y][0-9][A-Za-z]?))))\\s?[0-9][A-Za-z]{2})',
  },
  {
    id: 'US',
    name: 'United States of America',
    postal: '\\d{5}(?:[-\\s]\\d{4})?',
  },
  {
    id: 'UY',
    name: 'Uruguay',
    postal: '[0-9]{5}',
  },
  {
    id: 'UZ',
    name: 'Uzbekistan',
    postal: '[0-9]{6}',
  },
  {
    id: 'VU',
    name: 'Vanuatu',
  },
  {
    id: 'VE',
    name: 'Venezuela',
    postal: '[0-9]{4}(-[A-Z]{1})?',
  },
  {
    id: 'VN',
    name: 'Vietnam',
    postal: '[0-9]{6}',
  },
  {
    id: 'VG',
    name: 'Virgin Islands (British)',
    postal: 'VG[0-9]{4}',
  },
  {
    id: 'VI',
    name: 'Virgin Islands (US)',
    range: ['00801', '00851'],
    postal: '\\d{5}(?:[-\\s]\\d{4})?',
  },
  {
    id: 'YE',
    name: 'Yemen',
  },
  {
    id: 'ZM',
    name: 'Zambia',
    postal: '[0-9]{5}',
  },
  {
    id: 'ZW',
    name: 'Zimbabwe',
  },
];

export default addressBook;
