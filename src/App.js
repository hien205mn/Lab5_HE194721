import { Routes, Route, BrowserRouter } from 'react-router-dom';
import { ContextProvider } from './context/ContextProvider';
import HomePage from './component/HomePage';
function App() {
    return (
        <ContextProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                </Routes>
            </BrowserRouter>
        </ContextProvider>
    )
}

export default App;