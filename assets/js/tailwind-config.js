/**
 * Cấu hình Tailwind CSS dùng chung cho toàn bộ trang web Hương Vị Xưa
 */
tailwind.config = {
    theme: {
        extend: {
            colors: {
                crimson: {
                    DEFAULT: '#861A1A',
                    dark: '#570F0F',
                    deep: '#3B0A0A',
                    soft: '#F6E8E5'
                },
                gold: {
                    DEFAULT: '#D19C40',
                    bright: '#EBC87E',
                    pale: '#F9EED3'
                },
                cream: {
                    DEFAULT: '#FAF4E8',
                    soft: '#F2E7D3',
                    card: '#FFFDF8'
                },
                lotus: {
                    DEFAULT: '#1E3E31',
                    light: '#2B5242',
                    soft: '#E5EFEA'
                },
                ink: {
                    DEFAULT: '#221611',
                    muted: '#68574C'
                }
            },
            fontFamily: {
                sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
                serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
                calligraphy: ['"Dancing Script"', 'cursive']
            },
            boxShadow: {
                heritage: '0 14px 36px rgba(34, 22, 17, 0.08)',
                'heritage-hover': '0 24px 50px rgba(87, 15, 15, 0.16)',
                gold: '0 10px 30px rgba(209, 156, 64, 0.28)'
            }
        }
    }
};
