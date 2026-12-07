import { render, screen } from '@testing-library/react';
import Distributors from '../pages/distributors';

jest.mock('../hooks/useEmailForm', () => ({
    useEmailForm: () => ({ handleSubmit: jest.fn((e) => e.preventDefault()), isLoading: false, isSuccess: false, error: null }),
}));

describe('Distributors page', () => {
    it('renders the B2B pitch', () => {
        render(<Distributors />);
        expect(screen.getByRole('heading', { level: 1, name: /Станете част от мрежата/ })).toBeInTheDocument();
    });

    it('has the distributor form with its hidden form type', () => {
        const { container } = render(<Distributors />);
        expect(screen.getByLabelText(/Име на фирмата/)).toBeRequired();
        expect(screen.getByRole('button', { name: 'Заявете цени на едро' })).toBeInTheDocument();
        expect(container.querySelector('input[name="form_type"]')).toHaveValue('ЗАЯВКА ЗА ДИСТРИБУТОР НА GRUPA INCO');
    });
});
