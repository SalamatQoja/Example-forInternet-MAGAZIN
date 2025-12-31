import {
  Box,
  Card,
  CardMedia,
  Typography,
  IconButton,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import MinimizeIcon from '@mui/icons-material/Minimize';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch } from 'react-redux';
import {updateItemStart,removeItemStart,} from '../features/cart/cartSlice';
import { CartItem } from '../features/cart/cartService';

interface Props {
  item: CartItem;
}

function CartItemComponent({ item }: Props) {
  const dispatch = useDispatch();

  const handleIncrease = () => {
    dispatch(updateItemStart({ id: item.id, product: item.product.id, quantity: item.quantity + 1 }));
  };

  const handleDecrease = () => {
    if (item.quantity > 1) {
      dispatch(updateItemStart({ id: item.id, product: item.product.id, quantity: item.quantity - 1 }));
    }
  };

  const handleRemove = () => {
    dispatch(removeItemStart(item.id));
  };

  return (
    <Card sx={{ display: 'flex', mb: 2, p: 1, alignItems: 'center' }}>
      <CardMedia
        component="img"
        image={item.product.images[0].image}
        alt={item.product.name}
        sx={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 1, mr: 2 }}
      />
      <Box sx={{ flex: 1 }}>
        <Typography variant="subtitle1">{item.product.name}</Typography>
        <Typography color="text.secondary">
          {item.product.price} so‘m × {item.quantity} = {item.quantity * item.product.price} so‘m
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mt: 1, gap: 1 }}>
          <IconButton size="small" onClick={handleDecrease} disabled={item.quantity <= 1}>
            <MinimizeIcon sx={{mt:'-15px'}}/>
          </IconButton>
          <Typography>{item.quantity}</Typography>
          <IconButton size="small" onClick={handleIncrease}>
            <AddIcon />
          </IconButton>
        </Box>
      </Box>
      <IconButton onClick={handleRemove} sx={{ ml: 1 }}>
        <DeleteIcon />
      </IconButton>
    </Card>
  );
}

export default CartItemComponent
