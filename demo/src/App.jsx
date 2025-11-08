import { configureStore,createSlice } from '@reduxjs/toolkit';
import { Provider, useSelector, useDispatch } from 'react-redux';

const Slice=createSlice({name:"input_text",initialState:{value:""},reducers:{setInputext:(state,action)=>{state.value=action.payload;},},});

const {setInputext}=Slice.actions;
const store=configureStore({reducer:{input_text:Slice.reducer,},});

const ComponentB=()=>{
  const dispatch=useDispatch();
  const handleChange=(e)=>{
    dispatch(setInputext(e.target.value));
  };

  return (
    <div className='p-4 bg-white shadow-md rounded-2xl mb-4'>
      <h2 className="text-xl font-semibold mb-2 text-blue-700">Component B</h2>
      <input type='text' placeholder='Input here' onChange={handleChange} className="border border-gray-300 rounded-lg p-2 w-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
    </div>
  );
};

const ComponentC=()=>{
  const value=useSelector((state)=>state.input_text.value);
  return (
    <div className="p-4 bg-white shadow-md rounded-2xl">
      <h2 className="text-xl font-semibold mb-2 text-green-700">Component C</h2>
      <p>Value is :</p> <span className="text-blue-600 font-medium">{value}</span>
    </div>
  );
};

const ComponentA=()=>{
  return (
    <div className="max-w-md mx-auto mt-10 font-sans space-y-4">
      <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">Component A (Parent)</h2>
      <ComponentB/>
      <ComponentC/>
    </div>
  );
};

export default function App(){
  return (
    <Provider store={store}>
      <ComponentA/>
    </Provider>
  );
}