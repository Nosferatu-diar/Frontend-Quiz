// rrd imports
import { Link } from 'react-router-dom'

// custom hooks
import { useFetch } from '../hooks/useFetch'

const MenuLinks = () => {
	const {
		data: quizzes,
		error,
		isPending,
	} = useFetch('https://json-api.uz/api/project/Levi-Frontend-Quiz/quizzes')

	console.log(quizzes, error, isPending)

	return (
		<div>
			{isPending && <h1>Loading...</h1>}
			{error && <h1>{error}</h1>}
			<div className='menu-list'>
				{quizzes &&
					quizzes.data.map(item => {
						return (
							<Link
								to={`/quiz/${item.title}`}
								key={item.title}
								className='menu-item header-lego'
							>
								<figure style={{ backgroundColor: item.color }}>
									<img src={item.icon} alt={item.title} />
								</figure>
								<span>{item.title}</span>
							</Link>
						)
					})}
			</div>
		</div>
	)
}

export default MenuLinks
