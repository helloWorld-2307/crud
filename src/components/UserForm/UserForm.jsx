import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { addUser, updateUser } from '../../store/crudSlice';
import { toast } from 'react-toastify';
import { useTheme } from '../../context/ThemeContext';

// Yup validation schema
const validationSchema = Yup.object().shape({
  name: Yup.string()
    .trim()
    .required('Name is required')
    .min(2, 'Name must be at least 2 characters'),
  email: Yup.string()
    .trim()
    .required('Email is required')
    .email('Invalid email format'),
  subject: Yup.string()
    .required('Subject is required'),
  gender: Yup.string()
    .required('Gender is required')
    .oneOf(['male', 'female', 'other'], 'Please select a valid gender'),
  contact: Yup.string()
    .trim()
    .required('Contact is required')
    .matches(/^\d{10}$/, 'Contact must be exactly 10 digits'),
});

const UserForm = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const users = useSelector((state) => state.crud.users);
  const isEdit = Boolean(id);

  const initialValues = {
    name: '',
    email: '',
    subject: '',
    gender: '',
    contact: '',
  };

  const [initialFormValues, setInitialFormValues] = useState(initialValues);

  useEffect(() => {
    if (isEdit) {
      const user = users.find((u) => u.id === parseInt(id));
      if (user) {
        setInitialFormValues({
          name: user.name || '',
          email: user.email || '',
          subject: user.subject || '',
          gender: user.gender || '',
          contact: user.contact || '',
        });
      } else {
        toast.info('User not found', {
          position: 'top-right',
          theme: isDark ? 'dark' : 'light',
        });
        navigate('/');
      }
    } else {
      setInitialFormValues(initialValues);
    }
  }, [id, isEdit, users, navigate, isDark]);

  const handleSubmit = (values, { setSubmitting }) => {
    if (isEdit) {
      dispatch(updateUser({ ...values, id: parseInt(id) }));
      toast.success('User updated successfully!', {
        position: 'top-right',
        theme: isDark ? 'dark' : 'light',
      });
    } else {
      dispatch(addUser(values));
      toast.success('User added successfully!', {
        position: 'top-right',
        theme: isDark ? 'dark' : 'light',
      });
    }
    setSubmitting(false);
    navigate('/');
  };

  const inputClass = (hasError) => `w-full px-4 py-2 rounded-lg border ${
    isDark
      ? `bg-gray-800 border-gray-700 text-white focus:border-blue-500 ${
          hasError ? 'border-red-500' : ''
        }`
      : `bg-white border-gray-300 text-gray-900 focus:border-blue-500 ${
          hasError ? 'border-red-500' : ''
        }`
  } focus:outline-none focus:ring-2 focus:ring-blue-500`;

  const labelClass = `block text-sm font-medium mb-2 ${
    isDark ? 'text-gray-300' : 'text-gray-700'
  }`;

  return (
    <div className={`max-w-2xl mx-auto ${
      isDark ? 'bg-gray-800' : 'bg-white'
    } rounded-lg shadow-lg p-6 md:p-8`}>
      <h2 className={`text-2xl font-bold mb-6 ${
        isDark ? 'text-white' : 'text-gray-900'
      }`}>
        {isEdit ? 'Edit User' : 'Add New User'}
      </h2>
      <Formik
        initialValues={initialFormValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize={true}
      >
        {({ isSubmitting, errors, touched }) => (
          <Form className="space-y-4">
            {/* Name */}
            <div>
              <label htmlFor="name" className={labelClass}>
                Name *
              </label>
              <Field
                type="text"
                id="name"
                name="name"
                className={inputClass(errors.name && touched.name)}
                placeholder="Enter full name"
              />
              <ErrorMessage
                name="name"
                component="p"
                className="mt-1 text-sm text-red-500"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className={labelClass}>
                Email *
              </label>
              <Field
                type="email"
                id="email"
                name="email"
                className={inputClass(errors.email && touched.email)}
                placeholder="Enter email address"
              />
              <ErrorMessage
                name="email"
                component="p"
                className="mt-1 text-sm text-red-500"
              />
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="subject" className={labelClass}>
                Subject *
              </label>
              <Field
                as="select"
                id="subject"
                name="subject"
                className={inputClass(errors.subject && touched.subject)}
              >
                <option value="">Select a subject</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Science">Science</option>
                <option value="English">English</option>
                <option value="History">History</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
              </Field>
              <ErrorMessage
                name="subject"
                component="p"
                className="mt-1 text-sm text-red-500"
              />
            </div>

            {/* Gender */}
            <div>
              <label className={labelClass}>Gender *</label>
              <div className="flex gap-6 mt-2" role="group" aria-labelledby="gender-group">
                <label className={`flex items-center cursor-pointer ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <Field
                    type="radio"
                    name="gender"
                    value="male"
                    className="mr-2 w-4 h-4"
                  />
                  Male
                </label>
                <label className={`flex items-center cursor-pointer ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <Field
                    type="radio"
                    name="gender"
                    value="female"
                    className="mr-2 w-4 h-4"
                  />
                  Female
                </label>
                <label className={`flex items-center cursor-pointer ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <Field
                    type="radio"
                    name="gender"
                    value="other"
                    className="mr-2 w-4 h-4"
                  />
                  Other
                </label>
              </div>
              <ErrorMessage
                name="gender"
                component="p"
                className="mt-1 text-sm text-red-500"
              />
            </div>

            {/* Contact */}
            <div>
              <label htmlFor="contact" className={labelClass}>
                Contact *
              </label>
              <Field
                type="tel"
                id="contact"
                name="contact"
                className={inputClass(errors.contact && touched.contact)}
                placeholder="Enter 10-digit contact number"
                maxLength="10"
              />
              <ErrorMessage
                name="contact"
                component="p"
                className="mt-1 text-sm text-red-500"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded-lg transition-colors"
              >
                {isSubmitting
                  ? 'Submitting...'
                  : isEdit
                  ? 'Update User'
                  : 'Add User'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/')}
                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                  isDark
                    ? 'bg-gray-700 hover:bg-gray-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                }`}
              >
                Cancel
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default UserForm;
