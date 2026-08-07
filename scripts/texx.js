function texx() {
    const weftvals = ['00','33','66','99','cc','ff'];
    const warpvals = ['00','22','44','66','88','aa','cc','ee'];
    let colors = [];
    const warp = [];
    const weft = [];
    const opacity = 'FF';

    for (const r of warpvals)
        for (const g of warpvals)
            for (const b of warpvals)
                colors.push(`#${r}${g}22${opacity}`);

    for (let i = 0; i < 5; i++)
        warp.push(...colors);

    colors = [];

    for (const r of weftvals)
        for (const g of weftvals)
            for (const b of weftvals)
                colors.push(`#12${g}${b}${opacity}`);

    for (let i = 0; i < 5; i++)
        weft.push(...colors);

    const warps = warp
        .map((c,i)=>`${c} ${i/(warp.length-1)*200}%`)
        .join(', ');
    
    const wefts = weft
        .map((c,i)=>`${c} ${i/(weft.length-1)*10}%`)
        .join(', ');

    return `
        repeating-linear-gradient(90deg, ${warps}),
        repeating-linear-gradient(0deg, ${wefts})
    `;
}

document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.style.setProperty('--texx', texx());
});


