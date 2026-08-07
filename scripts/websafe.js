function webSafe() {
    const vals = ['00','33','66','99','cc','ff'];
    const color = [];
    const colors = [];
    const opacity = ['99']

    for (const r of vals)
        for (const g of vals)
            for (const b of vals)
                color.push(`#${r}${g}${b}${opacity}`);

    for (let i = 0; i < 5; i++)
        colors.push(...color);

    const warp = colors
        .map((c,i)=>`${c} ${i/(colors.length-1)*50}%`)
        .join(', ');
    
    const weft = colors
        .map((c,i)=>`${c} ${i/(colors.length-1)*75}%`)
        .join(', ');

    return `
        repeating-linear-gradient(90deg, ${warp}),
        repeating-linear-gradient(0deg, ${weft})
    `;
}

document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.style.setProperty('--webSafe', webSafe());
});











// function webSafeCyan() {
//     const vals = ['00','33','66','99','cc','ff'];
//     const colors = [];
//     for (const r of vals) for (const g of vals) for (const b of vals) colors.push(`#${0}${g}${b}`);
//     return `linear-gradient(90deg, ${colors.map((c,i)=>`${c} ${i/colors.length*100}%`).join(', ')})`;
// }

// function webSafeMagenta() {
//     const vals = ['00','33','66','99','cc','ff'];
//     const colors = [];
//     for (const r of vals) for (const g of vals) for (const b of vals) colors.push(`#${r}${0}${b}`);
//     colors.push(...colors);
//     return `linear-gradient(90deg, ${colors.map((c,i)=>`${c} ${i/colors.length*100}%`).join(', ')})`;
// }

