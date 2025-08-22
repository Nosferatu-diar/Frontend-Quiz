// rrd imports
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

// layouts
import MainLayout from './layouts/MainLayout'

// pages
import { ErrorPage, HomePage, QuizPage } from './pages'

function App() {
	const routes = createBrowserRouter([
		{
			path: '/',
			element: <MainLayout />,
			errorElement: <ErrorPage />,
			children: [
				{
					index: true,
					element: <HomePage />,
				},
				{
					path: '/quiz/:title',
					element: <QuizPage />,
				},
			],
		},
	])
	return <RouterProvider router={routes} />
}

export default App
