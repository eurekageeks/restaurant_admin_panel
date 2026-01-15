import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import nonveg6 from './nonveg6.jpeg'; // import the image
export default function ActionAreaCard4() {
  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={nonveg6}
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
           
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
