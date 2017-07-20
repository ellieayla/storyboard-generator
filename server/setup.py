from setuptools import setup, find_packages

setup(
    name='storyboardgenerator',
    version='1.0',
    url='',
    license='',
    install_requires=['Flask', 'attrs'],
    tests_require=["pytest", "pytest-catchlog", "pytest-flakes", "pytest-pep8"],
    packages=find_packages(),
    author='Team Awesomness',
    author_email='',
    description=''
)
