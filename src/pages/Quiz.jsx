import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Test } from '../components'
import { useFetch } from '../components/hooks/useFetch'

const QuizPage = () => {
	const { title } = useParams()
	const {
		data: quizzes,
		error,
		isPending,
	} = useFetch(
		`https://6867851de3fefb261edef986.mockapi.io/quizzes?title=${title}`
	)
	useEffect(() => {
		document.title = 'Quiz' + ' ' + title
	}, [title])

	return (
		<section className='quiz-container container'>
			{isPending && <h1>Loading</h1>}
			{error && <h1>{error}</h1>}
			{quizzes && <Test questions={quizzes?.[0]} />}
		</section>
	)
}

export default QuizPage
