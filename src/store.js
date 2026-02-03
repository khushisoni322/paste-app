import { configureStore } from '@reduxjs/toolkit'
import pasteReducer from './redux/slice'

export default configureStore({
  reducer: {
    paste : pasteReducer,
  },
})