document.cookie = 'wixAge=conf; path=/products/wixoss/; max-age=31536000; samesite=lax';

if (location.pathname.startsWith('/products/wixoss/age_check/')) {
	const back = (location.search + location.hash).replace(/^\?back=/, '');
	const safe = back.startsWith('/products/wixoss/') && !back.startsWith('/products/wixoss/age_check/');
	location.replace(safe ? back : '/products/wixoss/');
}
