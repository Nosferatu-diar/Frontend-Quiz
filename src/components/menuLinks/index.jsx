// rrd imports
import { Link } from 'react-router-dom'

// custom hooks
import { useFetch } from '../hooks/useFetch'

const MenuLinks = () => {
	const {
		data: quizzes,
		error,
		isPending,
	} = useFetch('https://6867851de3fefb261edef986.mockapi.io/quizzes')

	return (
		<div>
			{error && <h1>{error}</h1>}
			{isPending ? (
				<h1>Data is loading!...</h1>
			) : (
				<div className='menu-list'>
					{quizzes &&
						quizzes.map(item => {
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
			)}
		</div>
	)
}

export default MenuLinks
