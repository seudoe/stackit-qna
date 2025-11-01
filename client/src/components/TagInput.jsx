import React from 'react'
import Select from 'react-select'

const TagInput = ({ value, onChange, placeholder = "Select tags..." }) => {
    const tagOptions = [
        { value: 'javascript', label: 'JavaScript' },
        { value: 'react', label: 'React' },
        { value: 'nodejs', label: 'Node.js' },
        { value: 'mongodb', label: 'MongoDB' },
        { value: 'express', label: 'Express' },
        { value: 'html', label: 'HTML' },
        { value: 'css', label: 'CSS' },
        { value: 'tailwind', label: 'Tailwind CSS' },
        { value: 'jwt', label: 'JWT' },
        { value: 'authentication', label: 'Authentication' },
        { value: 'database', label: 'Database' },
        { value: 'api', label: 'API' },
        { value: 'frontend', label: 'Frontend' },
        { value: 'backend', label: 'Backend' },
        { value: 'fullstack', label: 'Full Stack' }
    ]

    const handleChange = (selectedOptions) => {
        const tags = selectedOptions ? selectedOptions.map(option => option.value) : []
        onChange(tags)
    }

    const selectedValues = value.map(tag => {
        const existingOption = tagOptions.find(option => option.value === tag)
        return existingOption || { value: tag, label: tag }
    })

    return (
        <Select
            isMulti
            value={selectedValues}
            onChange={handleChange}
            options={tagOptions}
            placeholder={placeholder}
            className="react-select-container"
            classNamePrefix="react-select"
        />
    )
}

export default TagInput