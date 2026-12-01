export default function Graph({ delta }) {
    let image, description;
    if (delta > 0) {
        image = 'deltaPlus.png';
        description = 'Parabola przecina os X w dwoch punktach';
    } else if (delta === 0) {
        image = 'deltaZero.png';
        description = 'Parabola styka sie z osia X w jednym punkcie';
    } else {
        image = 'deltaMinus.png';
        description = 'Parabola nie ma punktow wspolnych z osia X';
    }

    return (
        <div className="Graph">
            <img src={image} alt={description} width={300} />
            <p>{description}</p>
        </div>
    );
}
