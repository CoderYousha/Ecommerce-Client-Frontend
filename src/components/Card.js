import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export default function MediaCard({ title, image, description, subTitle, btn1Name, btn2Name, onClickBtn1, onClickBtn2, btn1Disable = false, btn2Disable = false }) {
    return (
        <Card sx={{ maxWidth: 345 }} className='max-sm:w-full'>
            {
                image &&
                <CardMedia
                    sx={{ height: 140 }}
                    image={image}
                    title="green iguana"
                />
            }
            <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                    {title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {description}
                </Typography>
                <Typography gutterBottom variant="h6" fontWeight={800} component="div" className='pt-3 text-green-500'>
                    {subTitle}
                </Typography>
            </CardContent>
            <CardActions>
                <Button size="small" disabled={btn1Disable} onClick={() => onClickBtn1()}>{btn1Name}</Button>
                <Button size="small" disabled={btn2Disable} onClick={onClickBtn2}>{btn2Name}</Button>
            </CardActions>
        </Card>
    );
}
