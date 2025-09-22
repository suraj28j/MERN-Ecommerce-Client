import React from 'react'
import { Label } from '../ui/label'
import { Select } from '../ui/select';
import { SelectContent, SelectItem, SelectTrigger, SelectValue } from '@radix-ui/react-select';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';

const CommonForm = ({ formControls, formData, setFormData, onSubmit, buttonText }) => {

    const renderInputByComponentType = (getControlItem) => {
        let element = null;
        const value = formData[getControlItem.name] || '';
        switch (getControlItem.componantType) {
            case 'input':
                element = (
                    <input
                        name={getControlItem.name}
                        placeholder={getControlItem.placeholder}
                        id={getControlItem.name}
                        type={getControlItem.type}
                        value={value}
                        onChange={event => setFormData({
                            ...formData, [getControlItem.name]: event.target.value
                        })}
                    />
                )
                break;

            case 'select':
                element = (
                    <Select onValueChange={(value) => setFormData({
                        ...formData,
                        [getControlItem.name]: value
                    })} value={value}>
                        <SelectTrigger className='w-full'>
                            <SelectValue placeholder={getControlItem.placeholder} />
                        </SelectTrigger>
                        <SelectContent>
                            {
                                getControlItem.options && getControlItem.options.length > 0 ?
                                    getControlItem.options.map(optionsItem => <SelectItem key={optionsItem.id} value={optionsItem.id}>{optionsItem.label}</SelectItem>) : null
                            }
                        </SelectContent>
                    </Select>

                )
                break;

            case 'textarea':
                element = (
                    <Textarea
                        name={getControlItem.name}
                        placeholder={getControlItem.placeholder}
                        id={getControlItem.id}
                        value={value}
                        onChange={event => setFormData({
                            ...formData, [getControlItem.name]: event.target.value
                        })}
                    />
                )
                break;



            default:
                element = <input
                    name={getControlItem.name}
                    placeholder={getControlItem.placeholder}
                    id={getControlItem.name}
                    type={getControlItem.type}
                    value={value}
                    onChange={event => setFormData({
                        ...formData, [getControlItem.name]: event.target.value
                    })}
                />
                break;
        }

        return element;
    }
    return (
        <form onSubmit={onSubmit}>
            <div className='flex flex-col gap-3'>
                {
                    formControls.map((controlItem) => (
                        <div className='grid w-full gap-1.5' key={controlItem.name}>
                            <Label className="mb-1">{controlItem.label}</Label>
                            {renderInputByComponentType(controlItem)}
                        </div>
                    ))
                }
            </div>
            <Button type='submit' className="mt-2 w-full">{buttonText || 'submit'}</Button>
        </form>
    )
}

export default CommonForm
