import { combineReducers } from "redux";
import { productsReducer } from "./productsReducer";
import { cartReducer } from "./cartReducer";

export const rootReducer = combineReducers({productos:productsReducer, carrito:cartReducer});